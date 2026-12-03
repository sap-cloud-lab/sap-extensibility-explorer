sap.ui.define(["sap/ui/thirdparty/jszip"], function (JSZip) {
	"use strict";

	/* Duplicate checks for the STO upload. Nothing here blocks: it only finds what to warn about.
	   1  source  - the file was made with Download Unposted Lines; hidden column U holds the line it came from
	   2  same    - an earlier upload has exactly the same lines
	   3  line    - a line matches an unposted line of another upload */

	var SRC = "SRC:";
	var UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

	function z0(v) { return String(v || "").trim().replace(/^0+(?=\d)/, ""); }

	/* what makes two lines the same order: type, plant, product, quantity, cost object and G/L */
	function key(l) {
		return [String(l.OrderType || "").toLowerCase().trim(), String(l.Plant || "").trim(), String(l.Product || "").toUpperCase().trim(),
			Number(l.POQuantity) || 0, z0(l.CostCenter).toUpperCase(), String(l.WBSElement || "").toUpperCase().trim(), z0(l.GLAccount)].join("|");
	}

	function posted(l) { return l.Status === "P"; }

	/* hidden column U of a downloaded file -> { excel row: source line UUID } */
	function readSources(vData) {
		var m = {};
		try {
			var z = new JSZip(vData);
			var aSheets = Object.keys(z.files).filter(function (n) { return /^xl\/worksheets\/sheet\d+\.xml$/.test(n); }).sort();
			if (!aSheets.length) { return m; }
			var aSst = [];
			var oSst = z.file("xl/sharedStrings.xml");
			if (oSst) {
				(oSst.asText().match(/<si>[\s\S]*?<\/si>/g) || []).forEach(function (si) {
					aSst.push((si.match(/<t[^>]*>[^<]*<\/t>/g) || []).map(function (t) { return t.replace(/<[^>]+>/g, ""); }).join(""));
				});
			}
			var sh = z.file(aSheets[0]).asText(), re = /<c r="U(\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g, a;
			while ((a = re.exec(sh)) !== null) {
				var sBody = a[3] || "", v = "";
				var mv = /<v>([^<]*)<\/v>/.exec(sBody), mt = /<t[^>]*>([^<]*)<\/t>/.exec(sBody);
				if (/t="s"/.test(a[2]) && mv) { v = aSst[Number(mv[1])] || ""; } else if (mt) { v = mt[1]; } else if (mv) { v = mv[1]; }
				v = String(v).trim();
				if (v.indexOf(SRC) === 0 && UUID.test(v.slice(SRC.length))) { m[Number(a[1])] = v.slice(SRC.length).toLowerCase(); }
			}
		} catch (e) { /* not a file we made, or unreadable: no source links */ }
		return m;
	}

	/* aTarget, aPool: STOs as the list builds them ({runUuid, seq, tempId, items, code, createdAt, uploadedBy, sto})
	   mSrc: { runUuid: { excel row: source line UUID } }
	   returns { sto: { "run|seq": { src: [...], line: [...] } }, same: { runUuid: [earlier STO of the identical upload] } } */
	function analyse(aTarget, aPool, mSrc, mOpt) {
		mOpt = mOpt || {};
		var mItem = {}, mKey = {}, mRun = {};
		aPool.forEach(function (s) {
			(mRun[s.runUuid] = mRun[s.runUuid] || []).push(s);
			s.items.forEach(function (l) {
				var o = { sto: s, line: l };
				mItem[String(l.ItemUuid).toLowerCase()] = o;
				(mKey[key(l)] = mKey[key(l)] || []).push(o);
			});
		});
		var oRes = { sto: {}, same: {} };

		aTarget.forEach(function (t) {
			var k = t.runUuid + "|" + t.seq, mS = (mSrc || {})[t.runUuid] || {};
			var aSrc = [], aLine = [], mSeenSrc = {}, mSeenLine = {};
			t.items.forEach(function (l) {
				// 1 - the line this one was downloaded from
				var sSrc = mS[l.RowNo], oS = sSrc && mItem[sSrc];
				if (oS && oS.sto.runUuid !== t.runUuid) {
					var ks = oS.sto.runUuid + "|" + oS.sto.seq;
					if (!mSeenSrc[ks]) { mSeenSrc[ks] = { sto: oS.sto, posted: 0, open: 0 }; aSrc.push(mSeenSrc[ks]); }
					if (posted(oS.line)) { mSeenSrc[ks].posted++; } else { mSeenSrc[ks].open++; }
				}
				// 3 - the same line still waiting in another upload
				if (l.Status === "P") { return; }
				(mKey[key(l)] || []).forEach(function (o) {
					if (o.sto.runUuid === t.runUuid || posted(o.line)) { return; }
					var ko = o.sto.runUuid + "|" + o.sto.seq;
					if (mSeenSrc[ko]) { return; }
					if (!mSeenLine[ko]) { mSeenLine[ko] = { sto: o.sto, rows: [] }; aLine.push(mSeenLine[ko]); }
					mSeenLine[ko].rows.push({ mine: l.RowNo, theirs: o.line.RowNo });
				});
			});
			// a line matched through its source is already covered by check 1
			aLine = aLine.filter(function (x) { return !mSeenSrc[x.sto.runUuid + "|" + x.sto.seq]; });
			if (aSrc.length || aLine.length) { oRes.sto[k] = { src: aSrc, line: aLine }; }
		});

		// 2 - an earlier upload with exactly the same lines
		if (!mOpt.noSame) {
			var fnSig = function (aS) {
				return aS.reduce(function (a, s) { return a.concat(s.items.map(key)); }, []).sort().join("\n");
			};
			var mTRun = {};
			aTarget.forEach(function (t) { mTRun[t.runUuid] = true; });
			Object.keys(mTRun).forEach(function (r) {
				var aMine = mRun[r] || aTarget.filter(function (t) { return t.runUuid === r; });
				var sSig = fnSig(aMine), sAt = (aMine[0] || {}).createdAt || "";
				Object.keys(mRun).forEach(function (r2) {
					if (r2 === r) { return; }
					var aOther = mRun[r2];
					if ((aOther[0].createdAt || "") > sAt) { return; }
					if (fnSig(aOther) === sSig) { (oRes.same[r] = oRes.same[r] || []).push(aOther); }
				});
			});
		}
		return oRes;
	}

	function head(sTempId) { return String(sTempId || "").replace(/_\d{3}$/, ""); }

	/* plain sentences for one STO */
	function stoText(oHit) {
		var a = [];
		(oHit.src || []).forEach(function (x) {
			a.push(x.open
				? "Made from " + x.sto.tempId + ", which is still in the list and not posted. Delete it if this replaces it."
				: "Made from " + x.sto.tempId + ", which is already posted" + (x.sto.sto ? " as STO " + x.sto.sto : "") + ".");
		});
		(oHit.line || []).forEach(function (x) {
			a.push(x.rows.length + " line(s) are the same as " + x.sto.tempId + " (not posted): row " +
				x.rows.map(function (r) { return r.mine + " = row " + r.theirs; }).join(", row ") + ".");
		});
		return a;
	}

	function sameText(aRuns) {
		return aRuns.map(function (aS) {
			var nP = aS.filter(function (s) { return s.code === "P"; }).length;
			return "Same lines as " + head(aS[0].tempId) + ", uploaded by " + (aS[0].uploadedBy || "?") + " on " + (aS[0].uploadedAt || "?") +
				" (" + (nP === aS.length ? "posted" : nP ? nP + " of " + aS.length + " STOs posted" : "not posted") + ").";
		});
	}

	/* the same findings as cards for the details popover: icon, title, sentence and the other STO to open */
	function details(oHit, aSame) {
		// only the key of the other STO is kept: a full STO object would make the list model circular
		var ref = function (s) { return { runUuid: s.runUuid, seq: s.seq, tempId: s.tempId }; };
		var a = [];
		((oHit && oHit.src) || []).forEach(function (x) {
			a.push(x.open
				? { icon: "sap-icon://download", title: "Made from a downloaded STO", sto: ref(x.sto),
					text: "This STO was made with Download Unposted Lines from " + x.sto.tempId + ". That STO is still in the list and not posted. Delete it if this one replaces it." }
				: { icon: "sap-icon://sys-enter-2", title: "Made from a posted STO", sto: ref(x.sto),
					text: "This STO was made from " + x.sto.tempId + ", which is already posted" + (x.sto.sto ? " as STO " + x.sto.sto : "") + "." });
		});
		((oHit && oHit.line) || []).forEach(function (x) {
			a.push({ icon: "sap-icon://duplicate", title: "Same lines in another upload", sto: ref(x.sto),
				text: x.rows.length + " line(s) match " + x.sto.tempId + ", which is not posted: row " +
					x.rows.map(function (r) { return r.mine + " = row " + r.theirs; }).join(", row ") + "." });
		});
		(aSame || []).forEach(function (aS) {
			var nP = aS.filter(function (s) { return s.code === "P"; }).length;
			a.push({ icon: "sap-icon://upload", title: "Same file uploaded before", sto: ref(aS[0]),
				text: head(aS[0].tempId) + " has exactly the same lines. Uploaded by " + (aS[0].uploadedBy || "?") + " on " + (aS[0].uploadedAt || "?") +
					" (" + (nP === aS.length ? "posted" : nP ? nP + " of " + aS.length + " STOs posted" : "not posted") + ")." });
		});
		return a;
	}

	return { details: details, key: key, readSources: readSources, analyse: analyse, stoText: stoText, sameText: sameText, head: head, SRC: SRC };
});
