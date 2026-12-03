sap.ui.define([], function () {
	"use strict";

	var SRV = "/sap/opu/odata4/sap/zui_cfa_stoupl_o4/srvd/sap/zui_cfa_stoupl/0001/";
	var NS = "com.sap.gateway.srvd.zui_cfa_stoupl.v0001.";
	var sToken = null;

	function runKey(sRun, bActive) {
		return "UploadRun(RunUuid=" + sRun + ",IsActiveEntity=" + (bActive ? "true" : "false") + ")";
	}
	function lineKey(sItem, bActive) {
		return "UploadLine(ItemUuid=" + sItem + ",IsActiveEntity=" + (bActive ? "true" : "false") + ")";
	}

	function readError(oResp, sText) {
		var sMsg = sText || "";
		try {
			var o = JSON.parse(sText);
			if (o.error) {
				sMsg = o.error.message;
				(o.error.details || []).forEach(function (d) {
					if (d.message && sMsg.indexOf(d.message) < 0) { sMsg += "\n" + d.message; }
				});
			}
		} catch (e) { /* plain text */ }
		var oErr = new Error(sMsg || ("Request failed (" + oResp.status + ")"));
		oErr.status = oResp.status;
		return oErr;
	}

	function token() {
		if (sToken) { return Promise.resolve(sToken); }
		return fetch(SRV, { method: "HEAD", headers: { "X-CSRF-Token": "Fetch" }, credentials: "same-origin" })
			.then(function (r) { sToken = r.headers.get("X-CSRF-Token"); return sToken; });
	}

	function send(sMethod, sPath, vBody, mHeaders, bRetried) {
		return token().then(function (sTok) {
			var mH = Object.assign({ "Accept": "application/json", "X-CSRF-Token": sTok }, mHeaders || {});
			if (sMethod !== "GET" && sPath !== "UploadRun" && !mH["If-Match"]) { mH["If-Match"] = "*"; }
			var oInit = { method: sMethod, headers: mH, credentials: "same-origin", cache: "no-store" };
			if (vBody !== undefined) {
				if (vBody instanceof Blob) {
					oInit.body = vBody;
				} else {
					mH["Content-Type"] = "application/json";
					oInit.body = JSON.stringify(vBody);
				}
			}
			return fetch(SRV + sPath, oInit).then(function (r) {
				if (r.status === 403 && !bRetried && (r.headers.get("X-CSRF-Token") || "").toLowerCase() === "required") {
					sToken = null;
					return send(sMethod, sPath, vBody, mHeaders, true);
				}
				return r.text().then(function (t) {
					if (!r.ok) { throw readError(r, t); }
					var o = t ? JSON.parse(t) : {};
					o["@etag"] = o["@odata.etag"] || r.headers.get("ETag");
					return o;
				});
			});
		});
	}

	// the service needs an explicit field list (a read without $select fails on this entity)
	var LINE_FIELDS = "ItemUuid,RunUuid,RowNo,SequenceNo,OrderType,Product,Plant,PurchasingGroup,POQuantity,GIQuantity," +
		"CostCenter,WBSElement,ItemText,GLAccount," +
		"DeliveryName1,DeliveryName2,DeliveryStreet,DeliveryHouseNumber,DeliveryCity,DeliveryPostalCode,DeliveryRegion,DeliveryCountry," +
		"Status,StatusCriticality,StatusName,Message,DerivedPurchasingGroup," +
		"StockTransportOrder,StockTransportOrderItem,CreatedBy,CreatedAt,LastChangedBy,LastChangedAt";

	function getAll(sPath) {
		return send("GET", sPath).then(function (o) { return o.value || []; });
	}

	return {
		runKey: runKey,

		/* ---------- search helps (released SAP lookups exposed in this service) ---------- */
		vh: function (sSet, mOpt) {
			mOpt = mOpt || {};
			var a = ["$top=" + (mOpt.top || 100)];
			var sQ = String(mOpt.search || "").replace(/[^A-Za-z0-9 .\/_&'-]/g, " ").replace(/(^|\s)-+/g, "$1").trim();
			if (sQ) { a.push("$search=" + encodeURIComponent(sQ)); }
			if (mOpt.filter) { a.push("$filter=" + encodeURIComponent(mOpt.filter)); }
			if (mOpt.orderby) { a.push("$orderby=" + encodeURIComponent(mOpt.orderby)); }
			if (mOpt.select) { a.push("$select=" + mOpt.select); }
			return getAll(sSet + "?" + a.join("&"));
		},

		/* ---------- reading ---------- */
		readLines: function (dFrom, dTo) {
			var sF = "CreatedAt ge " + dFrom.toISOString() + " and CreatedAt le " + dTo.toISOString() + " and IsActiveEntity eq true";
			return getAll("UploadLine?$select=" + LINE_FIELDS + "&$filter=" + encodeURIComponent(sF) +
				"&$orderby=" + encodeURIComponent("CreatedAt desc,SequenceNo,RowNo") + "&$top=20000");
		},
		readRuns: function (dFrom, dTo) {
			var sF = "CreatedAt ge " + dFrom.toISOString() + " and CreatedAt le " + dTo.toISOString() + " and IsActiveEntity eq true";
			return getAll("UploadRun?$select=RunUuid,RunId,FileName,Status,StatusText,CreatedBy,CreatedAt,TotalLines,PostedLines,ErrorLines,StoCount&$filter=" +
				encodeURIComponent(sF) + "&$top=2000");
		},
		readRun: function (sRun) {
			return send("GET", runKey(sRun, true) + "?$select=RunUuid,RunId,FileName,Status,StatusText,TotalLines,PostedLines,ErrorLines,StoCount,CreatedBy,CreatedAt");
		},
		readRunLines: function (sRun) {
			return getAll(runKey(sRun, true) + "/_Item?$select=" + LINE_FIELDS + "&$orderby=" + encodeURIComponent("SequenceNo,RowNo") + "&$top=5000");
		},
		/* SAP messages, one row each (ME21N style); aRuns = run UUIDs, iSeq optional */
		readMessages: function (aRuns, iSeq) {
			if (!aRuns.length) { return Promise.resolve([]); }
			var aChunks = [], i;
			for (i = 0; i < aRuns.length; i += 25) { aChunks.push(aRuns.slice(i, i + 25)); }
			return Promise.all(aChunks.map(function (a) {
				var sF = "(" + a.map(function (r) { return "RunUuid eq " + r; }).join(" or ") + ")" +
					(iSeq !== undefined ? " and SequenceNo eq " + iSeq : "");
				return getAll("UploadMessage?$filter=" + encodeURIComponent(sF) + "&$orderby=SortNo&$top=20000");
			})).then(function (r) { return [].concat.apply([], r); });
		},
		readUploaders: function () {
			return getAll("Uploader?$top=5000");
		},

		/* ---------- upload: draft, file, activate, check & post ---------- */
		upload: function (oFile) {
			var sRun;
			var sMime = oFile.type || "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
			return send("POST", "UploadRun", {}).then(function (o) {
				sRun = o.RunUuid;
				return send("PUT", runKey(sRun, false) + "/Attachment", oFile, { "Content-Type": sMime });
			}).then(function () {
				return send("PATCH", runKey(sRun, false), { FileName: oFile.name, MimeType: sMime });
			}).then(function () {
				return send("POST", runKey(sRun, false) + "/" + NS + "Activate", {});
			}).then(function () {
				return send("POST", runKey(sRun, true) + "/" + NS + "processRun", {});
			}).then(function () {
				return sRun;
			}, function (oErr) {
				// leave nothing half-made behind
				if (sRun) { send("POST", runKey(sRun, false) + "/" + NS + "Discard", {}).catch(function () {}); }
				throw oErr;
			});
		},

		/* ---------- edit lines of one STO, then check or post ---------- */
		saveLines: function (sRun, aChanges) {
			// aChanges: [{ItemUuid, changes:{...}}]
			if (!aChanges.length) { return Promise.resolve(); }
			return send("POST", runKey(sRun, true) + "/" + NS + "Edit", { PreserveChanges: true }).then(function () {
				return aChanges.reduce(function (p, c) {
					return p.then(function () { return send("PATCH", lineKey(c.ItemUuid, false), c.changes); });
				}, Promise.resolve());
			}).then(function () {
				return send("POST", runKey(sRun, false) + "/" + NS + "Activate", {});
			}, function (oErr) {
				send("POST", runKey(sRun, false) + "/" + NS + "Discard", {}).catch(function () {});
				throw oErr;
			});
		},
		/* add one line to an upload (the backend gives it the next free row number) */
		addLine: function (sRun, oData) {
			var oNew;
			return send("POST", runKey(sRun, true) + "/" + NS + "Edit", { PreserveChanges: true }).then(function () {
				return send("POST", runKey(sRun, false) + "/_Item", oData);
			}).then(function (o) {
				oNew = o;
				return send("POST", runKey(sRun, false) + "/" + NS + "Activate", {});
			}).then(function () { return oNew; }, function (oErr) {
				send("POST", runKey(sRun, false) + "/" + NS + "Discard", {}).catch(function () {});
				throw oErr;
			});
		},
		check: function (sRun) {
			return send("POST", runKey(sRun, true) + "/" + NS + "checkRun", {});
		},
		postSequence: function (oLine) {
			// the line's own ETag is required for this action ('*' is refused)
			return send("POST", lineKey(oLine.ItemUuid, true) + "/" + NS + "postSequence?$select=ItemUuid,Status", {},
				{ "If-Match": oLine["@odata.etag"] || "*" });
		},
		/* delete unposted STOs: the whole upload when every STO of it goes, else only those lines */
		deleteStos: function (sRun, aItemUuids, bWholeRun) {
			if (bWholeRun) { return send("DELETE", runKey(sRun, true)); }
			return send("POST", runKey(sRun, true) + "/" + NS + "Edit", { PreserveChanges: true }).then(function () {
				return aItemUuids.reduce(function (p, u) {
					return p.then(function () { return send("DELETE", lineKey(u, false)); });
				}, Promise.resolve());
			}).then(function () {
				return send("POST", runKey(sRun, false) + "/" + NS + "Activate", {});
			}, function (oErr) {
				send("POST", runKey(sRun, false) + "/" + NS + "Discard", {}).catch(function () {});
				throw oErr;
			});
		},
		/* the file as uploaded (used to read the hidden source column of a downloaded file) */
		readAttachment: function (sRun) {
			return fetch(SRV + runKey(sRun, true) + "/Attachment", { credentials: "same-origin", cache: "no-store" })
				.then(function (r) { if (!r.ok) { throw new Error("Attachment " + r.status); } return r.arrayBuffer(); });
		},
		discardDraft: function (sRun) {
			return send("POST", runKey(sRun, false) + "/" + NS + "Discard", {});
		},

		/* ---------- wait while the background job runs ---------- */
		waitForRun: function (sRun, fnTick) {
			var that = this, iTries = 0;
			return new Promise(function (resolve, reject) {
				(function poll() {
					that.readRun(sRun).then(function (o) {
						if (fnTick) { fnTick(o); }
						if (o.Status !== "Q" || ++iTries > 200) { resolve(o); } else { setTimeout(poll, 2500); }
					}, reject);
				}());
			});
		}
	};
});
