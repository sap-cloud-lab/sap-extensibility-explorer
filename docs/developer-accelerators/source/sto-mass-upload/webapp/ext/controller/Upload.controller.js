sap.ui.define([
	"sap/fe/core/PageController",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageBox",
	"sap/m/MessageToast",
	"sap/m/Popover",
	"sap/m/VBox",
	"sap/m/Link",
	"sap/m/Title",
	"sap/m/Dialog",
	"sap/m/Button",
	"sap/m/Table",
	"sap/m/Column",
	"sap/m/ColumnListItem",
	"sap/m/Text",
	"sap/m/ObjectStatus",
	"sap/ui/core/format/DateFormat",
	"cfa/ihs/stoupl/ext/Api",
	"cfa/ihs/stoupl/ext/Messages",
	"sap/m/List",
	"sap/m/StandardListItem",
	"cfa/ihs/stoupl/ext/Consumables",
	"sap/m/GroupHeaderListItem",
	"sap/m/HBox",
	"sap/m/Label",
	"sap/ui/core/Icon",
	"cfa/ihs/stoupl/ext/Duplicates",
	"sap/m/MessageStrip",
	"sap/m/VariantItem"
], function (PageController, JSONModel, MessageBox, MessageToast, Popover, VBox, Link, Title, Dialog, Button,
	Table, Column, ColumnListItem, Text, ObjectStatus, DateFormat, Api, Messages, List, StandardListItem, Consumables,
	GroupHeaderListItem, HBox, Label, Icon, Duplicates, MessageStrip, VariantItem) {
	"use strict";

	var oDT = DateFormat.getDateTimeInstance({ style: "medium" });

	// same naming as Upload General Journal Entries: "UPLD_ 2026-11-30 12:16:33(5733280)_001" (upload time, UTC)
	function uplId(sTs) {
		var m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}:\d{2})(?:\.(\d+))?/.exec(sTs || "");
		return m ? "UPLD_ " + m[1] + " " + m[2] + "(" + ((m[3] || "") + "0000000").slice(0, 7) + ")" : "UPLD_";
	}
	function pad(n, l) { n = String(n || ""); while (n.length < l) { n = "0" + n; } return n; }

	/* one STO, one line in the table: "Inventory", or "Mixed (2 Inv, 4 Cons)" when it has both types */
	function orderTypeText(aLines, bFull) {
		var m = {}, aT = [];
		aLines.forEach(function (l) { var t = l.OrderType || ""; if (!m[t]) { m[t] = 0; aT.push(t); } m[t]++; });
		if (aT.length < 2) { return aT[0] || ""; }
		var fnShort = function (t) { return t === "Inventory" ? "Inv" : t === "Consumables" ? "Cons" : t; };
		return bFull ? aT.map(function (t) { return m[t] + " " + t; }).join(", ")
			: "Mixed (" + aT.map(function (t) { return m[t] + " " + fnShort(t); }).join(", ") + ")";
	}

	/* One row per STO (= one sequence of one upload) */
	function buildStos(aLines, mRuns, mUsers) {
		var mGroups = {};
		aLines.forEach(function (l) {
			var k = l.RunUuid + "|" + l.SequenceNo;
			(mGroups[k] = mGroups[k] || []).push(l);
		});
		return Object.keys(mGroups).map(function (k) {
			var a = mGroups[k], f = a[0], run = mRuns[f.RunUuid] || {};
			var has = function (s) { return a.some(function (l) { return l.Status === s; }); };
			var all = function (s) { return a.every(function (l) { return l.Status === s; }); };
			var o = {
				runUuid: f.RunUuid, seq: f.SequenceNo, lines: a.length, items: a,
				runId: run.RunId || "", fileName: run.FileName || "",
				tempId: uplId(run.CreatedAt || f.CreatedAt) + "_" + pad(f.SequenceNo, 3),
				orderType: orderTypeText(a, false),
				orderTypeFull: orderTypeText(a, true),
				plants: Array.from(new Set(a.map(function (l) { return l.Plant; }))).join(", "),
				sto: Array.from(new Set(a.map(function (l) { return l.StockTransportOrder; }).filter(Boolean))).join(", "),
				uploadedBy: mUsers[f.CreatedBy] ? mUsers[f.CreatedBy] + " (" + f.CreatedBy + ")" : f.CreatedBy,
				userName: mUsers[f.CreatedBy] || "", userId: f.CreatedBy || "",
				createdAt: f.CreatedAt,
				uploadedAt: f.CreatedAt ? oDT.format(new Date(f.CreatedAt)) : "",
				message: (a.find(function (l) { return l.Status === "E" && l.Message; }) ||
					a.find(function (l) { return l.Message; }) || {}).Message || ""
			};
			if (has("Q") || has("R")) {
				o.code = "Q"; o.statusText = "Processing"; o.state = "Information"; o.icon = "sap-icon://pending";
			} else if (all("P")) {
				o.code = "P"; o.statusText = "Posted"; o.state = "Success"; o.icon = "sap-icon://sys-enter-2";
				o.message = "";
			} else if (has("P")) {
				o.code = "X"; o.statusText = "Partly posted"; o.state = "Warning"; o.icon = "sap-icon://alert";
			} else if (has("E")) {
				o.code = "E"; o.statusText = "Held - error"; o.state = "Error"; o.icon = "sap-icon://error";
			} else if (a.every(function (l) { return l.Status === "S" || l.Status === "W"; })) {
				// simulated with SAP and no errors: ready to post
				if (has("W")) {
					o.code = "OW"; o.statusText = "Ready - warnings"; o.state = "Warning"; o.icon = "sap-icon://alert";
				} else {
					o.code = "OK"; o.statusText = "Ready to post"; o.state = "Information"; o.icon = "sap-icon://accept";
				}
			} else {
				o.code = "H"; o.statusText = "Not simulated"; o.state = "None"; o.icon = "sap-icon://lateness";
			}
			return o;
		}).sort(function (x, y) {
			return (y.createdAt || "").localeCompare(x.createdAt || "") || (Number(x.seq) - Number(y.seq));
		});
	}

	return PageController.extend("cfa.ihs.stoupl.ext.controller.Upload", {

		onInit: function () {
			PageController.prototype.onInit.apply(this, arguments);
			var dTo = new Date(); dTo.setHours(23, 59, 59, 0);
			var dFrom = new Date(); dFrom.setDate(dFrom.getDate() - 7); dFrom.setHours(0, 0, 0, 0);
			this._oUi = new JSONModel({
				from: dFrom, to: dTo, stos: [], count: 0, busy: false, idle: true, canPost: false, canSimulate: false, canDelete: false, statusKey: "all",
				cnt: { all: 0, ready: 0, held: 0, notsim: 0, posted: 0 }, rows: [],
				stripVisible: false, stripText: "", stripType: "Information"
			});
			this.getView().setModel(this._oUi, "ui");
			this._aAll = [];
			// narrow screens (phone portrait, folded): the status filter becomes a dropdown
			// phone (portrait or landscape) and short screens: one line per upload, extra columns stay hidden instead of popping in under each row
			var fnWidth = function () {
				var bCompact = window.innerWidth < 1024 || window.innerHeight < 700;
				this._oUi.setProperty("/narrow", window.innerWidth < 820);
				this._oUi.setProperty("/compact", bCompact);
				var oTbl = this.byId("stoTable");
				if (oTbl) { oTbl.setHiddenInPopin(bCompact ? ["Low", "Medium"] : ["Low"]); }
			}.bind(this);
			fnWidth(); sap.ui.Device.resize.attachHandler(fnWidth);
			// page layout as in Upload General Journal Entries: white upload band, grey body, table set in from the edges
			if (!document.getElementById("cfaUplStyle")) {
				var oStyle = document.createElement("style");
				oStyle.id = "cfaUplStyle";
				oStyle.textContent = ".cfaUplBand{background:var(--sapBaseColor,#fff);padding:1.25rem 1rem 1.75rem;box-sizing:border-box}" +
					".cfaUplBody{padding:0.75rem 2rem 1rem;box-sizing:border-box}" +
					".cfaUplToolbar.sapMTB{background:var(--sapBackgroundColor,#f5f6f7);border-bottom:none;padding-left:0;padding-right:0}" +
					".cfaUplTable.sapMList{background:var(--sapList_Background,#fff);min-height:calc(100vh - 15.5rem)}" +
					".cfaGrid .sapMListTblCell,.cfaGrid .sapMListTblHeaderCell,.cfaGrid .sapMListTblSelCol,.cfaGrid .sapMListTblHighlightCell+.sapMListTblSelCol" + "{border-right:1px solid var(--sapList_BorderColor,#e5e5e5)}" + ".cfaGrid .sapMListTblHeaderCell{border-bottom:1px solid var(--sapList_HeaderBorderColor,#a8b2bd)}";
				oStyle.textContent += ".cfaStatusChips .sapMSegBBtn{padding:0 0.75rem}" +
					".cfaUplHeadId{font-weight:normal}" +
					".cfaStatusChips{max-width:44rem}.cfaFup{max-width:100%}.sapMListTblSubCntRow:has(> .sapMListTblSubCntVal > :is(.sapMText:empty,.sapUiHiddenPlaceholder):only-child){display:none}.sapMListTblSubCntRow:has(.cfaDupSlot):not(:has(.sapMObjStatus)):not(:has(.cfaDupBtn)){display:none}tr.sapMListTblSubRow:has(.sapMListTblSubCnt > .sapMListTblSubCntRow:only-child .cfaDupSlot):not(:has(.sapMObjStatus)):not(:has(.cfaDupBtn)){display:none}.cfaFup .sapUiFup{display:inline-flex;align-items:center}" +
					"@media (max-width:699px){.cfaUplBody{padding:0.5rem 0.75rem 1rem}.cfaUplBand{padding:1rem 0.75rem 1.25rem}.cfaFupLink{margin-top:0.5rem}}" +
					"@media (max-width:1023px),(max-height:699px){.cfaUplBand{padding:0.5rem 0.75rem}.cfaUplBody{padding:0 0.75rem 0.5rem}.cfaChipRow{margin-top:0.25rem!important;margin-bottom:0.5rem!important}.cfaUplTable.sapMList{min-height:0}.cfaFupLink{margin-top:0}}" +
					".sapMLIB.cfaUplHead:not(.sapMLIBSelected){background:var(--sapList_AlternatingBackground,#f7f8f9)}" +
					".sapMLIB.cfaUplHead:not(.sapMLIBSelected):hover{background:var(--sapList_Hover_Background,#eaecee)}" +
					".cfaIndent{margin-left:1.75rem}" +
					".cfaKpi{background:var(--sapBackgroundColor,#f5f6f7);border-radius:0.5rem;padding:0.5rem 0.875rem;min-width:6.5rem;margin-right:0.5rem}" +
					".cfaKpi .sapMTitle{font-size:1.5rem}" +
					// the duplicate flag: a bare orange icon (with the count on upload rows), no button box
					".cfaDupBtn.sapMBtn{height:1.5rem;padding:0}" +
					".cfaDupBtn .sapMBtnInner,.cfaDupBtn:hover .sapMBtnInner,.cfaDupBtn .sapMBtnInner.sapMBtnActive{background:transparent!important;border:none!important;box-shadow:none!important;height:1.5rem;min-width:0!important;padding:0!important}" +
					".cfaDupBtn .sapMBtnInner.sapMBtnIconFirst.sapMBtnText{padding-left:0!important}" +
					".cfaDupBtn .sapMBtnIcon{color:var(--sapCriticalElementColor,#e76500)!important;line-height:1.5rem;margin-left:0;width:1.125rem}" +
					".cfaDupBtn .sapMBtnContent{color:var(--sapCriticalTextColor,#e76500)!important;line-height:1.5rem;padding-left:0.25rem}" +
					".cfaDupBtn:hover .sapMBtnIcon,.cfaDupBtn:hover .sapMBtnContent{opacity:0.7}" +
					".cfaNoWrap .sapMObjStatusWrapper,.cfaNoWrap .sapMObjStatusText,.cfaNoWrap.sapMObjStatus{white-space:nowrap}.cfaNoWrap .cfaDupBtn{flex-shrink:0}" +
					".cfaDupSlot{flex-shrink:0}.cfaDupSlot:not(:has(.cfaDupBtn)){display:none}.cfaDupSlot .cfaDupBtn{margin-right:0.5rem}" +
					".cfaAppBox{border:1px solid var(--sapInformationBorderColor,#0070f2);background:var(--sapInformationBackgroundColor,#f5faff);border-radius:0.5rem;padding:0 0.25rem 0 0.625rem;height:2rem}" +
					".cfaAppBox .sapMLabel{font-size:0.75rem;color:var(--sapContent_LabelColor,#556b82);margin-right:0.25rem}" +
					".cfaAppBox .sapMBtn{height:2rem;padding:0}.cfaAppBox .sapMBtnInner{height:1.75rem}" +
					".cfaAppBox .cfaAppSep{width:1px;height:1.125rem;background:var(--sapList_BorderColor,#d9d9d9);margin:0 0.125rem}" +
					".cfaDupCard{padding:0.5rem 0;border-bottom:1px solid var(--sapList_BorderColor,#e5e5e5)}" +
					".cfaDupNote{color:var(--sapContent_LabelColor,#556b82);font-size:0.875rem}";
				document.head.appendChild(oStyle);
			}
			// one row per upload with its STOs underneath, all open (click an upload row to fold it)
			this._mToggle = {};
			var oTable = this.byId("stoTable"), oTpl = oTable.getBindingInfo("items").template.clone();
			var that = this;
			// an upload row looks like any other row (same white background, same column and row lines);
			// its STOs show underneath, indented, when it is opened
			this._fnRow = function (sId, oCtx) {
				if (!oCtx.getProperty("isHeader")) {
					var oRow = oTpl.clone(sId);
					oRow.getCells()[0].addStyleClass("cfaIndent");
					return oRow;
				}
				return new ColumnListItem(sId, {
					type: "Active",
					vAlign: "Middle",
					press: function (oEvent) {
						var o = oEvent.getSource().getBindingContext("ui").getObject();
						that._mToggle[o.runUuid] = !o.open;
						that._buildRows();
					},
					cells: [
						new HBox({ alignItems: "Center", items: [
							new Icon({ src: "{= ${ui>open} ? 'sap-icon://navigation-down-arrow' : 'sap-icon://navigation-right-arrow' }" })
								.addStyleClass("sapUiTinyMarginEnd"),
							new Text({ text: "{ui>tempId}", wrapping: false }).addStyleClass("cfaUplHeadId")
						] }),
						new Text({ text: "{ui>stoText}" }),
						new ObjectStatus({ text: "{ui>statusText}", state: "{ui>state}", icon: "{ui>icon}" }).addStyleClass("cfaNoWrap"),
						new Text({ text: "{ui>sto}" }),
						new Text({ text: "{ui>orderType}" }),
						new Text({ text: "{ui>plants}" }),
						new Text({ text: "{ui>lines}" }),
						new Text({ text: "{ui>userName}", wrapping: false, tooltip: "{ui>userName}" }),
						new Text({ text: "{ui>userId}", wrapping: false }),
						new Text({ text: "{ui>uploadedAt}" }),
						// Message column on upload rows: one line like the Status column, e.g. "1 duplicate, 3 errors"
						new ObjectStatus({ text: "{ui>msgSummary}", state: "{ui>msgState}", icon: "{ui>msgIcon}", active: true,
							visible: "{= !!${ui>msgSummary} }", tooltip: "Click to see the details",
							press: function (oEvent) {
								var oS = oEvent.getSource(), o = oS.getBindingContext("ui").getObject();
								if (o.nMsg) { that._runMessages(o.runUuid, o.tempId); } else { that._dupHeadPress(o.runUuid, oS); }
							} }).addStyleClass("cfaNoWrap")
					]
				}).addStyleClass("cfaUplHead");
			};
			this._bindRows();
			this._vmInit();
			var oRouter = this.getAppComponent().getRouter();
			oRouter.getRoute("Upload").attachPatternMatched(this._load, this);
			// carry the column and row lines down through the empty part of the table, as in Upload General Journal Entries
			var fnGrid = this._gridLines.bind(this);
			this.byId("stoTable").addEventDelegate({ onAfterRendering: function () { setTimeout(fnGrid, 0); } });
			this.byId("stoTable").attachUpdateFinished(function () { setTimeout(fnGrid, 0); });
			window.addEventListener("resize", function () { clearTimeout(this._tGrid); this._tGrid = setTimeout(fnGrid, 100); }.bind(this));
		},

		_gridLines: function () {
			var oDom = this.byId("stoTable") && this.byId("stoTable").getDomRef();
			if (!oDom) { return; }
			var oBox = oDom.getBoundingClientRect(), sCol = "var(--sapList_BorderColor,#e5e5e5)", aStops = [], iLast = 0;
			var aTh = oDom.querySelectorAll("thead th");
			Array.prototype.forEach.call(aTh, function (th) {
				if (!th.offsetWidth) { return; }
				var x = Math.round(th.getBoundingClientRect().right - oBox.left) - 1;
				if (x <= iLast) { return; }
				aStops.push("transparent " + iLast + "px", "transparent " + x + "px", sCol + " " + x + "px", sCol + " " + (x + 1) + "px");
				iLast = x + 1;
			});
			var aRows = oDom.querySelectorAll("tbody tr.sapMLIB"), oLast = aRows[aRows.length - 1];
			var iRowH = oLast ? oLast.offsetHeight : 33;
			var iTop = Math.round((oLast || oDom.querySelector("thead") || oDom).getBoundingClientRect().bottom - oBox.top);
			var sV = aStops.length ? "linear-gradient(to right," + aStops.join(",") + ",transparent " + iLast + "px)" : "none";
			var sH = "repeating-linear-gradient(to bottom,transparent 0," + "transparent " + (iRowH - 1) + "px," + sCol + " " + (iRowH - 1) + "px," + sCol + " " + iRowH + "px)";
			oDom.style.backgroundImage = sV + "," + sH;
			oDom.style.backgroundRepeat = "no-repeat,no-repeat";
			oDom.style.backgroundPosition = "0 " + iTop + "px,0 " + iTop + "px";
			oDom.style.backgroundSize = "100% calc(100% - " + iTop + "px),100% calc(100% - " + iTop + "px)";
		},

		/* ---------------- data ---------------- */
		_load: function () {
			var oUi = this._oUi, that = this;
			var dFrom = oUi.getProperty("/from"), dTo = oUi.getProperty("/to");
			if (!dFrom || !dTo) { return Promise.resolve(); }
			oUi.setProperty("/busy", true);
			clearTimeout(this._iPoll);
			return Promise.all([Api.readLines(dFrom, dTo), Api.readRuns(dFrom, dTo), Api.readUploaders().catch(function () { return []; }),
				this._dupPool().catch(function () { return null; })])
				.then(function (r) {
					var mRuns = {}, mUsers = {};
					r[1].forEach(function (x) { mRuns[x.RunUuid] = x; });
					r[2].forEach(function (x) { mUsers[x.UserID] = x.UserName; });
					that._mRuns = mRuns;
					that._mUsers = mUsers;
					var aStos = buildStos(r[0], mRuns, mUsers);
					that._setPool(r[3], aStos);
					that._markDups(aStos);
					var aRunIds = Array.from(new Set(aStos.map(function (x) { return x.runUuid; })));
					return Api.readMessages(aRunIds).catch(function () { return []; }).then(function (aMsgs) {
						aStos.forEach(function (x) {
							x.messages = aMsgs.filter(function (m) { return m.RunUuid === x.runUuid && String(m.SequenceNo) === String(x.seq); });
							// the item-level cause first; SAP's header line "still contains faulty items" says nothing on its own
							var oFirst = x.messages.find(function (m) { return m.Severity === "E" && m.Kind !== "H"; }) ||
								x.messages.find(function (m) { return m.Severity === "E"; }) ||
								x.messages.find(function (m) { return m.Severity === "W"; });
							if (x.code !== "P" && oFirst) { x.message = oFirst.MessageText; }
							x.msgSummary = x.code === "P" ? "" : Messages.summary(x.messages);
							// the Message column shows only warnings and errors, as a link to the details
							if (!x.msgSummary && x.code === "E" && x.message) { x.msgSummary = "1 error"; }
							x.msgState = /error/.test(x.msgSummary) ? "Error" : /warning/.test(x.msgSummary) ? "Warning" : "None";
							if (x.msgState === "None") { x.msgSummary = ""; }
							x.msgIcon = x.msgState === "Error" ? "sap-icon://error" : "sap-icon://alert";
						});
						that._aAll = aStos;
						that._applyFilter();
					});
				})
				.then(function () {
					if (that._aAll.some(function (s) { return s.code === "Q"; })) {
						that._iPoll = setTimeout(that._load.bind(that), 3000);
					}
				})
				.catch(function (e) { MessageBox.error(e.message); })
				.finally(function () { oUi.setProperty("/busy", false); });
		},

		/* ---------------- duplicate checks ---------------- */
		/* uploads of the last 60 days, read at most once a minute (the list itself may show only a week) */
		_dupPool: function (bFresh) {
			var that = this, n = Date.now();
			if (!bFresh && this._oPool && n - this._oPool.t < 60000) { return this._oPool.p; }
			var p = Promise.all([Api.readLines(new Date(n - 60 * 86400000), new Date(n + 86400000)),
				Api.readRuns(new Date(n - 60 * 86400000), new Date(n + 86400000))]);
			this._oPool = { t: n, p: p };
			p.catch(function () { that._oPool = null; });
			return p;
		},

		/* pool = the 60-day uploads, with the freshly read list on top */
		_setPool: function (aRaw, aStos) {
			var m = {}, mRuns = {};
			if (aRaw) {
				aRaw[1].forEach(function (x) { mRuns[x.RunUuid] = x; });
				buildStos(aRaw[0], mRuns, this._mUsers || {}).forEach(function (s) { m[s.runUuid + "|" + s.seq] = s; });
			}
			aStos.forEach(function (s) { m[s.runUuid + "|" + s.seq] = s; });
			this._aPool = Object.keys(m).map(function (k) { return m[k]; });
			return this._aPool;
		},

		_freshPool: function () {
			var that = this;
			return this._dupPool(true).then(function (aRaw) { return that._setPool(aRaw, that._aAll); });
		},

		/* mark unposted STOs whose lines are still waiting in another upload, or whose upload repeats an earlier one */
		_markDups: function (aStos) {
			var aOpen = aStos.filter(this._deletable), o = Duplicates.analyse(aOpen, this._aPool || aStos, {});
			aStos.forEach(function (s) {
				var oHit = o.sto[s.runUuid + "|" + s.seq], aSame = o.same[s.runUuid];
				s.dupItems = Duplicates.details(oHit, aSame);
				s.dup = s.dupItems.length > 0;
			});
		},

		/* the duplicate icon on an STO row: the findings for that STO */
		onDupPress: function (oEvent) {
			var o = this._ctx(oEvent);
			this._dupPopover(oEvent.getSource(), [{ head: "", items: o.dupItems || [] }]);
		},

		/* the duplicate icon on an upload row: the findings for each of its STOs */
		_dupHeadPress: function (sRun, oSource) {
			var aSec = (this._oUi.getProperty("/stos") || []).filter(function (s) { return s.runUuid === sRun && s.dup; })
				.map(function (s) { return { head: s.tempId, items: s.dupItems || [] }; });
			this._dupPopover(oSource, aSec);
		},

		_dupPopover: function (oSource, aSec) {
			var that = this, aContent = [];
			aSec.forEach(function (sec) {
				if (sec.head) { aContent.push(new Title({ text: sec.head, level: "H5" }).addStyleClass("sapUiSmallMarginTop")); }
				sec.items.forEach(function (it) {
					var oOther = it.sto;
					aContent.push(new VBox({ items: [
						new HBox({ alignItems: "Center", items: [
							new Icon({ src: it.icon, color: "Critical" }).addStyleClass("sapUiTinyMarginEnd"),
							new Label({ text: it.title, design: "Bold" })
						] }),
						new Text({ text: it.text }).addStyleClass("sapUiTinyMarginTop"),
						new Link({ text: "Open " + oOther.tempId, press: function () { oPop.close(); that._openSto(oOther); } })
							.addStyleClass("sapUiTinyMarginTop")
					] }).addStyleClass("cfaDupCard"));
				});
			});
			aContent.push(new Text({ text: "Warning only - nothing is blocked. Delete the STO you don't need, or keep both if both orders are wanted." })
				.addStyleClass("sapUiSmallMarginTop cfaDupNote"));
			var oPop = new Popover({
				title: "Possible duplicate",
				icon: "sap-icon://duplicate",
				placement: "Auto",
				contentWidth: "26rem",
				content: [new VBox({ items: aContent }).addStyleClass("sapUiSmallMargin")],
				afterClose: function () { oPop.destroy(); }
			});
			this.getView().addDependent(oPop);
			oPop.openBy(oSource);
		},

		/* the popup after an upload: old STOs this file was made from, earlier identical uploads, lines waiting elsewhere */
		_dupAfterUpload: function (aRun, mSrcRows) {
			if (!aRun.length) { return; }
			var that = this, sRun = aRun[0].runUuid, mSrc = {};
			mSrc[sRun] = mSrcRows || {};
			var o = Duplicates.analyse(aRun, this._aPool || this._aAll, mSrc);
			var mOld = {}, aOldOpen = [], aOldPosted = [], aLine = [];
			aRun.forEach(function (s) {
				var oHit = o.sto[s.runUuid + "|" + s.seq];
				if (!oHit) { return; }
				oHit.src.forEach(function (x) {
					var k = x.sto.runUuid + "|" + x.sto.seq;
					if (mOld[k]) { return; }
					mOld[k] = true;
					if (x.open && that._deletable(x.sto)) { aOldOpen.push(x.sto); } else if (!x.open) { aOldPosted.push(x.sto); }
				});
				oHit.line.forEach(function (x) {
					aLine.push(s.tempId + ": " + x.rows.length + " line(s) also in " + x.sto.tempId + " (not posted)");
				});
			});
			// an identical upload that this file was made from is already covered above
			var aSame = (o.same[sRun] || []).filter(function (aS) { return !aS.some(function (x) { return mOld[x.runUuid + "|" + x.seq]; }); });
			if (!aOldOpen.length && !aOldPosted.length && !aSame.length && !aLine.length) { return; }

			var aTxt = [];
			if (aOldOpen.length) {
				aTxt.push("This file was made with Download Unposted Lines. The STOs it came from are still in the list and not posted:\n" +
					aOldOpen.map(function (x) { return "  " + x.tempId; }).join("\n") +
					"\nIf the new upload replaces them, delete the old ones so the goods are not ordered twice.");
			}
			if (aOldPosted.length) {
				aTxt.push("Some lines come from STOs that are already posted:\n" +
					aOldPosted.map(function (x) { return "  " + x.tempId + (x.sto ? " - STO " + x.sto : ""); }).join("\n"));
			}
			if (aSame.length) { aTxt.push(Duplicates.sameText(aSame).join("\n")); }
			if (aLine.length) {
				aTxt.push("Lines that are also waiting in another upload:\n" + aLine.slice(0, 10).map(function (x) { return "  " + x; }).join("\n") +
					(aLine.length > 10 ? "\n  ... and " + (aLine.length - 10) + " more" : ""));
			}
			var aNew = aRun.filter(this._deletable);
			var aBtn = [];
			if (aOldOpen.length) {
				aBtn.push(new Button({ text: "Delete Old STOs", type: "Emphasized", press: function () { oDlg.close(); that._doDelete(aOldOpen); } }));
			}
			if (aNew.length && (aSame.length || aLine.length || aOldPosted.length)) {
				aBtn.push(new Button({ text: "Delete This Upload", press: function () { oDlg.close(); that._doDelete(aNew); } }));
			}
			aBtn.push(new Button({ text: "Keep Both", press: function () { oDlg.close(); } }));
			var oDlg = new Dialog({
				title: "Possible duplicate upload",
				type: "Message",
				state: "Warning",
				contentWidth: "34rem",
				content: [new Text({ text: aTxt.join("\n\n") + "\n\nNothing has been posted. This is a warning only." })],
				buttons: aBtn,
				afterClose: function () { oDlg.destroy(); }
			});
			this.getView().addDependent(oDlg);
			oDlg.open();
		},

		_group: function (s) {
			return (s.code === "OK" || s.code === "OW") ? "ready" : s.code === "E" ? "held" : s.code === "H" ? "notsim"
				: (s.code === "P" || s.code === "X") ? "posted" : "other";
		},

		_applyFilter: function () {
			var that = this, q = (this._sQuery || "").toLowerCase();
			var aQ = !q ? this._aAll : this._aAll.filter(function (s) {
				return [s.tempId, s.sto, s.uploadedBy, s.plants, s.orderType, s.orderTypeFull, s.message, s.fileName]
					.concat(s.items.map(function (l) { return l.Product; })).join(" ").toLowerCase().indexOf(q) >= 0;
			});
			var mCnt = { all: aQ.length, ready: 0, held: 0, notsim: 0, posted: 0 };
			aQ.forEach(function (s) { var g = that._group(s); if (mCnt[g] !== undefined) { mCnt[g]++; } });
			this._oUi.setProperty("/cnt", mCnt);
			var sKey = this._oUi.getProperty("/statusKey") || "all";
			var a = sKey === "all" ? aQ : aQ.filter(function (s) { return that._group(s) === sKey; });
			this._oUi.setProperty("/stos", a);
			this._oUi.setProperty("/count", a.length);
			this._buildRows();
			this._oUi.setProperty("/canPost", false);
			this._oUi.setProperty("/canSimulate", false);
			this._oUi.setProperty("/canDelete", false);
		},

		/* rows = a header per upload, then its STOs when the upload is open */
		_buildRows: function () {
			var that = this, a = this._oUi.getProperty("/stos") || [], aRows = [], mRun = {}, aOrder = [];
			a.forEach(function (s) {
				if (!mRun[s.runUuid]) { mRun[s.runUuid] = []; aOrder.push(s.runUuid); }
				mRun[s.runUuid].push(s);
			});
			aOrder.forEach(function (r) {
				var aS = mRun[r], f = aS[0];
				// uploads are folded by default; Expand All, a search or the user's click opens them
				var bOpen = that._mToggle[r] !== undefined ? that._mToggle[r] : (that._bOpenAll || !!that._sQuery);
				var nLines = aS.reduce(function (n, s) { return n + s.lines; }, 0);
				var mC = {};
				aS.forEach(function (s) { var g = that._group(s); mC[g] = (mC[g] || 0) + 1; });
				var aTxt = [], uniq = function (sF) {
					return Array.from(new Set(aS.map(function (s) { return s[sF]; }).join(", ").split(", ").filter(Boolean))).join(", ");
				};
				if (mC.ready) { aTxt.push(mC.ready + " ready"); }
				if (mC.held) { aTxt.push(mC.held + " held"); }
				if (mC.notsim) { aTxt.push(mC.notsim + " not simulated"); }
				if (mC.posted) { aTxt.push(mC.posted + " posted"); }
				if (mC.other) { aTxt.push(mC.other + " processing"); }
				var nDup = aS.filter(function (s) { return s.dup; }).length;
				// errors and warnings of the STOs not yet posted, added up for the upload row
				var nE = 0, nW = 0;
				aS.forEach(function (s) {
					var t = s.msgSummary || "", mE = /(\d+) errors?/.exec(t), mW = /(\d+) warnings?/.exec(t);
					nE += mE ? Number(mE[1]) : 0; nW += mW ? Number(mW[1]) : 0;
				});
				var aMsg = [];
				if (nDup) { aMsg.push(nDup + (nDup === 1 ? " duplicate" : " duplicates")); }
				if (nE) { aMsg.push(nE + (nE === 1 ? " error" : " errors")); }
				if (nW) { aMsg.push(nW + (nW === 1 ? " warning" : " warnings")); }
				aRows.push({
					isHeader: true, runUuid: r, open: bOpen,
					tempId: f.tempId.replace(/_\d{3}$/, ""),
					stoText: aS.length + (aS.length === 1 ? " STO" : " STOs"),
					statusText: aTxt.join(", "),
					state: mC.held ? "Error" : (mC.ready || nDup) ? "Warning" : mC.posted === aS.length ? "Success" : "None",
					icon: mC.held ? "sap-icon://error" : mC.posted === aS.length ? "sap-icon://sys-enter-2" : mC.ready ? "sap-icon://alert" : "",
					nDup: nDup, nDupText: nDup ? nDup + (nDup === 1 ? " duplicate" : " duplicates") : "", nMsg: nE + nW,
					msgSummary: aMsg.join(", "), msgState: nE ? "Error" : aMsg.length ? "Warning" : "None",
					msgIcon: nE ? "sap-icon://error" : nW ? "sap-icon://alert" : "sap-icon://duplicate", sto: "", orderType: "", plants: uniq("plants"), lines: nLines,
					uploadedBy: f.uploadedBy, userName: f.userName, userId: f.userId, uploadedAt: f.uploadedAt, fileName: f.fileName || ""
				});
				if (bOpen) { aS.forEach(function (s) { aRows.push(s); }); }
			});
			this.byId("stoTable").removeSelections(true);
			this._oUi.setProperty("/rows", aRows);
			this._bindRows();
		},

		/* bind again on every change so header rows and STO rows are always rebuilt in the right place */
		_bindRows: function () {
			this.byId("stoTable").bindItems({ path: "ui>/rows", factory: this._fnRow });
		},

		onStatusFilter: function () { this._applyFilter(); this._vmDirty(); },

		/* ---------------- saved views (variants): columns shown, their widths and the status filter ---------------- */
		_vmInit: function () {
			var that = this, oVM = this.byId("vm");
			if (!oVM) { return; }
			this._oVar = { def: "standard", items: [] };
			this._vmStandard = this._vmCapture();
			oVM.attachSelect(function (e) { that._vmApply(e.getParameter("key")); });
			oVM.attachSave(function (e) { that._vmSave(e); });
			oVM.attachManage(function (e) { that._vmManage(e); });
			this._vmFill();
			this._vmPers().then(function (p) { return p.getPersData(); }).then(function (d) {
				if (d && d.items) { that._oVar = d; }
				that._vmFill();
				that._vmApply(that._oVar.def || "standard");
			}).catch(function () { /* no saved views yet */ });
		},

		/* stored per user in the launchpad personalisation, so the views follow the user to any browser */
		_vmPers: function () {
			if (!this._pPers) {
				var oComp = this.getAppComponent();
				this._pPers = sap.ushell.Container.getServiceAsync("PersonalizationV2").then(function (s) {
					return s.getPersonalizer({ container: "cfa.ihs.stoupl.views", item: "uploadList" },
						{ keyCategory: s.KeyCategory.FIXED_KEY, writeFrequency: s.WriteFrequency.LOW, clientStorageAllowed: true }, oComp);
				});
			}
			return this._pPers;
		},

		_vmCapture: function () {
			return {
				cols: this.byId("stoTable").getColumns().map(function (c) { return { v: c.getVisible(), w: c.getWidth() }; }),
				statusKey: this._oUi.getProperty("/statusKey") || "all"
			};
		},

		_vmFill: function () {
			var oVM = this.byId("vm"), sUser = "";
			try { sUser = sap.ushell.Container.getUser().getFullName(); } catch (e) { sUser = ""; }
			oVM.destroyItems();
			oVM.addItem(new VariantItem({ key: "standard", title: "Standard", author: "SAP", remove: false, rename: false, changeable: false }));
			(this._oVar.items || []).forEach(function (v) {
				oVM.addItem(new VariantItem({ key: v.key, title: v.title, author: sUser, remove: true, rename: true, changeable: true }));
			});
			oVM.setDefaultKey(this._oVar.def || "standard");
		},

		_vmApply: function (sKey) {
			var oVM = this.byId("vm"), d = sKey === "standard" ? this._vmStandard
				: (this._oVar.items || []).find(function (v) { return v.key === sKey; });
			if (!d) { d = this._vmStandard; sKey = "standard"; }
			this.byId("stoTable").getColumns().forEach(function (c, i) {
				var o = (d.cols || [])[i];
				if (o) { c.setVisible(o.v !== false); if (o.w) { c.setWidth(o.w); } }
			});
			this._oUi.setProperty("/statusKey", d.statusKey || "all");
			this._applyFilter();
			oVM.setSelectedKey(sKey);
			oVM.setModified(false);
			setTimeout(this._gridLines.bind(this), 50);
		},

		_vmSave: function (e) {
			var oVM = this.byId("vm"), sKey = oVM.getSelectedKey(), d = this._vmCapture();
			var o = e.getParameter("overwrite") && sKey !== "standard"
				? (this._oVar.items || []).find(function (v) { return v.key === sKey; }) : null;
			if (o) {
				o.cols = d.cols; o.statusKey = d.statusKey;
			} else {
				sKey = "v" + Date.now();
				this._oVar.items.push({ key: sKey, title: e.getParameter("name"), cols: d.cols, statusKey: d.statusKey });
			}
			if (e.getParameter("def")) { this._oVar.def = sKey; }
			this._vmFill();
			oVM.setSelectedKey(sKey);
			oVM.setModified(false);
			this._vmStore("View saved");
		},

		_vmManage: function (e) {
			var oVM = this.byId("vm"), aDel = e.getParameter("deleted") || [], aRen = e.getParameter("renamed") || [];
			this._oVar.items = (this._oVar.items || []).filter(function (v) { return aDel.indexOf(v.key) < 0; });
			aRen.forEach(function (r) { var v = this._oVar.items.find(function (x) { return x.key === r.key; }); if (v) { v.title = r.name; } }, this);
			if (e.getParameter("def")) { this._oVar.def = e.getParameter("def"); }
			if (aDel.indexOf(this._oVar.def) >= 0) { this._oVar.def = "standard"; }
			var sSel = oVM.getSelectedKey();
			this._vmFill();
			if (aDel.indexOf(sSel) >= 0) { this._vmApply("standard"); } else { oVM.setSelectedKey(sSel); }
			this._vmStore("Views updated");
		},

		_vmStore: function (sDone) {
			var that = this;
			this._vmPers().then(function (p) { return p.setPersData(that._oVar); })
				.then(function () { MessageToast.show(sDone); })
				.catch(function (err) { MessageBox.error("The view couldn't be saved: " + ((err && err.message) || err)); });
		},

		_vmDirty: function () { var oVM = this.byId("vm"); if (oVM) { oVM.setModified(true); } },

		onSearch: function (oEvent) { this._sQuery = oEvent.getParameter("newValue"); this._applyFilter(); },
		onDateChange: function () { this._load(); },
		onRefresh: function () { this._load(); },

		_strip: function (sType, sText) {
			this._oUi.setProperty("/stripType", sType);
			this._oUi.setProperty("/stripText", sText);
			this._oUi.setProperty("/stripVisible", !!sText);
		},

		/* ---------------- upload ---------------- */
		onTypeMismatch: function () {
			MessageBox.error("Please choose the STO upload template (.xlsx).");
		},

		onFileChange: function (oEvent) {
			var aFiles = oEvent.getParameter("files"), oFile = aFiles && aFiles[0], that = this, oUi = this._oUi;
			if (!oFile) { return; }
			oUi.setProperty("/idle", false);
			oUi.setProperty("/busy", true);
			this._strip("Information", "Uploading " + oFile.name + " - simulating the STOs with SAP. Nothing is posted...");
			// a file made with Download Unposted Lines carries the line each row came from in hidden column U
			var pSrc = (oFile.arrayBuffer ? oFile.arrayBuffer() : Promise.resolve(null))
				.then(function (b) { return b ? Duplicates.readSources(b) : {}; }).catch(function () { return {}; });
			Api.upload(oFile).then(function (sRun) {
				that._sLastRun = sRun;
				that._mToggle[sRun] = true;
				return Api.waitForRun(sRun);
			}).then(function (oRun) {
				var dNow = new Date();
				if (oUi.getProperty("/to") < dNow) { var d = new Date(); d.setHours(23, 59, 59, 0); oUi.setProperty("/to", d); }
				that._oPool = null;
				return that._load().then(function () {
					var aRun = that._aAll.filter(function (s) { return s.runUuid === that._sLastRun; });
					var nReady = aRun.filter(function (s) { return s.code === "OK" || s.code === "OW"; }).length;
					var nErr = aRun.length - nReady;
					if (!aRun.length) {
						that._strip("Error", oRun.StatusText || "No lines could be read from the file.");
					} else {
						that._strip(nErr ? "Warning" : "Success", aRun.length + " STO(s) simulated with SAP - nothing has been posted. " +
							nReady + " ready to post" + (nErr ? ", " + nErr + " with errors (open them to fix)" : "") +
							". Select the STOs and choose Post.");
					}
					return pSrc.then(function (mSrc) { that._dupAfterUpload(aRun, mSrc); });
				});
			}).catch(function (e) {
				that._strip("Error", e.message);
			}).finally(function () {
				oUi.setProperty("/idle", true);
				oUi.setProperty("/busy", false);
				that.byId("fileUploader").clear();
			});
		},

		onDownloadTemplate: function () {
			var that = this;
			this._xlsx(null).then(function (o) { that._saveBlob(o.blob, o.fileName); })
				.catch(function (e) { MessageBox.error(e.message); });
		},

		/* The upload template, optionally filled with the lines of the given STOs and their SAP messages (column T,
		   not read on upload). Delivery address columns L-S are hidden while the address is switched off. */
		_xlsx: function (aStos) {
			return new Promise(function (resolve, reject) {
				sap.ui.require(["cfa/ihs/stoupl/template/Template", "sap/ui/thirdparty/jszip"], function (T, JSZip) {
					try {
						var z = new JSZip(T.base64, { base64: true });
						var sst = z.file("xl/sharedStrings.xml").asText();
						var nBase = (sst.match(/<si>/g) || []).length, aNew = [];
						var esc = function (v) { return String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); };
						var str = function (v) { aNew.push("<si><t xml:space=\"preserve\">" + esc(v) + "</t></si>"); return nBase + aNew.length - 1; };
						var strip = function (v) { return String(v || "").replace(/^0+(?=\d)/, ""); };
						var sh = z.file("xl/worksheets/sheet1.xml").asText();
						sh = sh.replace(/<row r="15">[\s\S]*?<\/row>/, "");
						sh = sh.replace(/<col ([^>]*?)min="(1[2-9])" max="(1[2-9])"\/>/g, "<col $1min=\"$2\" max=\"$3\" hidden=\"1\"/>");
						var nRows = 0, nSto = 0;
						if (aStos && aStos.length) {
							sh = sh.replace(/<row r="(18|19|20)"[\s\S]*?<\/row>/g, "");
							// column U (hidden): the line each row came from, so a re-upload can point at the old STO
							sh = sh.replace("</cols>", "<col width=\"90\" customWidth=\"1\" min=\"20\" max=\"20\"/>" +
								"<col width=\"40\" customWidth=\"1\" hidden=\"1\" min=\"21\" max=\"21\"/></cols>");
							sh = sh.replace(/(<row r="17"[\s\S]*?)<\/row>/, function (m, p1) {
								return p1 + "<c r=\"T17\" s=\"2\" t=\"s\"><v>" + str("SAP message (not read on upload)") + "</v></c>" +
									"<c r=\"U17\" t=\"s\"><v>" + str("Source line (do not change)") + "</v></c></row>";
							});
							var r = 18, aOut = [];
							aStos.forEach(function (s) {
								nSto++;
								var aMsg = s.messages || [];
								s.items.slice().sort(function (a, b) { return a.RowNo - b.RowNo; }).forEach(function (l) {
									var aMine = aMsg.filter(function (m) { return m.RowNo === l.RowNo && m.Kind !== "H"; });
									var oM = aMine.find(function (m) { return m.Severity === "E"; }) || aMine.find(function (m) { return m.Severity === "W"; });
									var sMsg = (oM ? oM.MessageText : l.Message) || "";
									var aC = [];
									var add = function (sCol, v, bNum) {
										if (v === undefined || v === null || v === "" || (bNum && !Number(v))) { return; }
										aC.push(bNum ? "<c r=\"" + sCol + r + "\"><v>" + Number(v) + "</v></c>"
											: "<c r=\"" + sCol + r + "\" t=\"s\"><v>" + str(v) + "</v></c>");
									};
									add("A", nSto, true); add("B", l.OrderType); add("C", l.Product); add("D", l.Plant);
									add("E", strip(l.PurchasingGroup)); add("F", l.POQuantity, true); add("G", l.GIQuantity, true);
									add("H", strip(l.CostCenter)); add("I", l.WBSElement); add("J", l.ItemText); add("K", strip(l.GLAccount));
									add("T", String(sMsg).trim());
									if (l.ItemUuid) { add("U", Duplicates.SRC + l.ItemUuid); }
									aOut.push("<row r=\"" + r + "\">" + aC.join("") + "</row>");
									r++; nRows++;
								});
							});
							sh = sh.replace("</sheetData>", aOut.join("") + "</sheetData>");
							sh = sh.replace(/<dimension ref="[^"]*"\/>/, "<dimension ref=\"A1:U" + (r - 1) + "\"/>");
						}
						if (aNew.length) {
							var nAll = nBase + aNew.length;
							sst = sst.replace(/count="\d+"/, "count=\"" + nAll + "\"").replace(/uniqueCount="\d+"/, "uniqueCount=\"" + nAll + "\"")
								.replace("</sst>", aNew.join("") + "</sst>");
							z.file("xl/sharedStrings.xml", sst);
						}
						z.file("xl/worksheets/sheet1.xml", sh);
						resolve({ blob: z.generate({ type: "blob", compression: "DEFLATE",
							mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }),
							fileName: T.fileName, stos: nSto, rows: nRows });
					} catch (e) { reject(e); }
				}, reject);
			});
		},

		_saveBlob: function (oBlob, sName) {
			var a = document.createElement("a");
			a.href = URL.createObjectURL(oBlob);
			a.download = sName;
			document.body.appendChild(a); a.click(); document.body.removeChild(a);
			setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
		},

		/* Download Unposted Lines: STOs not yet posted (selected, or all in the list) back into the template, with their messages */
		onDownloadHeld: function () {
			var that = this, aSel = this._selected();
			// every STO that is not posted (held, ready or not simulated) can be taken back to Excel and changed
			var a = (aSel.length ? aSel : (this._oUi.getProperty("/stos") || [])).filter(this._deletable);
			if (!a.length) {
				MessageToast.show(aSel.length ? "All selected STOs are posted or still processing." : "There are no unposted STOs in the list.");
				return;
			}
			var d = new Date(), p2 = function (n) { return (n < 10 ? "0" : "") + n; };
			var sName = "STO-upload-unposted-lines-" + d.getFullYear() + "-" + p2(d.getMonth() + 1) + "-" + p2(d.getDate()) +
				"-" + p2(d.getHours()) + p2(d.getMinutes()) + ".xlsx";
			this._xlsx(a).then(function (o) {
				that._saveBlob(o.blob, sName);
				MessageBox.information(o.stos + " unposted STO(s), " + o.rows + " line(s) downloaded to " + sName + ".\n\n" +
					"Change the lines in Excel (column T shows SAP's message) and upload the file again. " +
					"Then delete the old STOs from the list so they are not posted twice.", { title: "Unposted lines downloaded" });
			}).catch(function (e) { MessageBox.error(e.message); });
		},

		/* drag a column edge to resize it (as in SAP's own tables); redraw the column lines afterwards */
		onColumnResized: function () { setTimeout(this._gridLines.bind(this), 50); this._vmDirty(); },

		onExpandAll: function () { this._mToggle = {}; this._bOpenAll = true; this._buildRows(); },

		onCollapseAll: function () {
			var that = this;
			this._mToggle = {};
			this._bOpenAll = false;
			this._buildRows();
		},

		/* ---------------- navigation ---------------- */
		_ctx: function (oEvent) { return oEvent.getSource().getBindingContext("ui").getObject(); },

		_openSto: function (oSto) {
			this.getAppComponent().getRouter().navTo("StoEdit", { run: oSto.runUuid, seq: String(oSto.seq) });
		},

		onRowPress: function (oEvent) { this._openSto(this._ctx(oEvent)); },

		onTempIdPress: function (oEvent) {
			var oSto = this._ctx(oEvent), that = this;
			var oPop = new Popover({
				showHeader: false, placement: "Right",
				content: new VBox({
					items: [
						new Title({ text: oSto.tempId, level: "H4" }).addStyleClass("sapUiSmallMargin"),
						new Link({
							text: oSto.code === "P" ? "Display Stock Transport Order Upload" : "Edit Stock Transport Order",
							press: function () { oPop.close(); that._openSto(oSto); }
						}).addStyleClass("sapUiSmallMarginBeginEnd sapUiSmallMarginBottom")
					]
				}),
				afterClose: function () { oPop.destroy(); }
			});
			this.getView().addDependent(oPop);
			oPop.openBy(oEvent.getSource());
		},

		onStoPress: function (oEvent) {
			this.openStoLinks(this._ctx(oEvent).sto.split(", ")[0], oEvent.getSource(), this.getView());
		},

		/* Smart-link style popover to SAP's own purchase order apps */
		openStoLinks: function (sSto, oSource, oView) {
			var aTargets = [
				{ text: "Purchase Order", so: "PurchaseOrder", action: "displayFactSheet" },
				{ text: "Manage Purchase Orders", so: "PurchaseOrder", action: "manage" },
				{ text: "Display Document Flow", so: "PurchaseOrder", action: "flowDisplay" }
			];
			if (!(sap.ushell && sap.ushell.Container)) {
				// opened by direct link (no launchpad): open SAP's purchase order apps in a new launchpad tab
				var oPopD = new Popover({
					showHeader: false, placement: "Right",
					content: new VBox({
						items: [new Title({ text: "Stock Transport Order " + sSto, level: "H4" }).addStyleClass("sapUiSmallMargin")]
							.concat(aTargets.map(function (t) {
								return new Link({
									text: t.text, target: "_blank",
									href: "/ui#" + t.so + "-" + t.action + "?PurchaseOrder=" + encodeURIComponent(sSto)
								}).addStyleClass("sapUiSmallMarginBeginEnd sapUiTinyMarginBottom");
							}))
					}),
					afterClose: function () { oPopD.destroy(); }
				});
				oView.addDependent(oPopD);
				oPopD.openBy(oSource);
				return;
			}
			sap.ushell.Container.getServiceAsync("Navigation").then(function (oNav) {
				return oNav.isNavigationSupported(aTargets.map(function (t) {
					return { target: { semanticObject: t.so, action: t.action } };
				})).then(function (aRes) {
					var aLinks = aTargets.filter(function (t, i) { return aRes[i] && aRes[i].supported; });
					var oPop = new Popover({
						showHeader: false, placement: "Right",
						content: new VBox({
							items: [new Title({ text: "Stock Transport Order " + sSto, level: "H4" }).addStyleClass("sapUiSmallMargin")]
								.concat(aLinks.map(function (t) {
									return new Link({
										text: t.text,
										press: function () {
											oPop.close();
											oNav.navigate({ target: { semanticObject: t.so, action: t.action }, params: { PurchaseOrder: sSto } });
										}
									}).addStyleClass("sapUiSmallMarginBeginEnd sapUiTinyMarginBottom");
								}))
								.concat(aLinks.length ? [] : [new Text({ text: "No purchase order app is assigned to your user." }).addStyleClass("sapUiSmallMargin")])
						}),
						afterClose: function () { oPop.destroy(); }
					});
					oView.addDependent(oPop);
					oPop.openBy(oSource);
				});
			});
		},

		_msgSet: function (s) {
			return {
				title: s.tempId + (s.sto ? "  -  STO " + s.sto : "") + "  -  " + s.uploadedBy + ", " + s.uploadedAt,
				// STOs posted before the message log existed get the same green success line ME21N shows
				messages: (s.messages && s.messages.length) ? s.messages : (s.code === "P" ? [{
					Severity: "S", Kind: "H", ItemNo: 0, SortNo: 0, MessageId: "", MessageNumber: "",
					MessageText: "Stock transport order " + s.sto + " created"
				}] : []),
				fallback: s.message
			};
		},

		/* all messages of one upload (every STO not yet posted) in one dialog */
		_runMessages: function (sRun, sTemp) {
			var that = this, aSets = (this._oUi.getProperty("/stos") || []).filter(function (s) {
				return s.runUuid === sRun && s.msgSummary;
			}).map(function (s) { return that._msgSet(s); });
			Messages.open(this.getView(), "Messages - " + sTemp, aSets);
		},
		onMessagesPress: function (oEvent) {
			var s = this._ctx(oEvent);
			Messages.open(this.getView(), "Messages - " + s.tempId, [this._msgSet(s)]);
		},

		onOpenPGMap: function () { this.getAppComponent().getRouter().navTo("PGList"); },

		onOpenConsumables: function () { Consumables.open(this.getView()); },

		/* ---------------- post selected ---------------- */
		_selected: function () {
			// ticking an upload row selects every STO of that upload
			var that = this, aOut = [], mSeen = {};
			this.byId("stoTable").getSelectedItems().forEach(function (i) {
				var o = i.getBindingContext("ui").getObject();
				var a = o.isHeader ? (that._oUi.getProperty("/stos") || []).filter(function (s) { return s.runUuid === o.runUuid; }) : [o];
				a.forEach(function (s) { var k = s.runUuid + "|" + s.seq; if (!mSeen[k]) { mSeen[k] = true; aOut.push(s); } });
			});
			return aOut;
		},

		onSelectionChange: function (oEvent) {
			// ticking an upload row ticks all its STOs; unticking one STO unticks its upload row
			var oT = this.byId("stoTable"), aChg = (oEvent && oEvent.getParameter && oEvent.getParameter("listItems")) || [];
			var fnObj = function (it) { var c = it.getBindingContext("ui"); return c ? c.getObject() : {}; };
			aChg.forEach(function (it) {
				var o = fnObj(it), b = it.getSelected();
				oT.getItems().forEach(function (c) {
					var oc = fnObj(c);
					if (oc.runUuid !== o.runUuid || c === it) { return; }
					if (o.isHeader && !oc.isHeader) { c.setSelected(b); }
					if (!o.isHeader && oc.isHeader && !b) { c.setSelected(false); }
				});
			});
			var aSel = this._selected();
			this._oUi.setProperty("/canPost", aSel.some(function (s) { return s.code === "OK" || s.code === "OW" || s.code === "X"; }));
			this._oUi.setProperty("/canSimulate", aSel.some(function (s) { return s.code !== "P" && s.code !== "Q"; }));
			this._oUi.setProperty("/canDelete", aSel.some(this._deletable));
		},

		/* Delete: only STOs with nothing posted and nothing running */
		_deletable: function (s) {
			return s.code !== "P" && s.code !== "X" && s.code !== "Q" && !s.items.some(function (l) { return l.Status === "P"; });
		},

		onDelete: function () {
			var that = this;
			var aSel = this._selected().filter(this._deletable);
			if (!aSel.length) { return; }
			var nSkip = this._selected().length - aSel.length;
			var nLines = aSel.reduce(function (n, s) { return n + s.lines; }, 0);
			MessageBox.warning("Delete " + aSel.length + " STO(s) and their " + nLines + " line(s)?\n\n" +
				aSel.map(function (s) { return s.tempId; }).join(", ") +
				"\n\nNothing has been posted for these. This can't be undone." +
				(nSkip ? "\n\n" + nSkip + " selected STO(s) are posted or still processing and will be kept." : ""), {
				title: "Delete STOs",
				actions: [MessageBox.Action.DELETE, MessageBox.Action.CANCEL],
				emphasizedAction: MessageBox.Action.DELETE,
				onClose: function (sAction) { if (sAction === MessageBox.Action.DELETE) { that._doDelete(aSel); } }
			});
		},

		_doDelete: function (aSel) {
			var that = this, oUi = this._oUi;
			var mRuns = {};
			aSel.forEach(function (s) { (mRuns[s.runUuid] = mRuns[s.runUuid] || []).push(s); });
			oUi.setProperty("/idle", false);
			oUi.setProperty("/busy", true);
			this._strip("Information", "Deleting " + aSel.length + " STO(s)...");
			Object.keys(mRuns).reduce(function (p, r) {
				return p.then(function () {
					var aRunStos = (that._aPool || that._aAll).filter(function (s) { return s.runUuid === r; });
					var bWhole = aRunStos.length === mRuns[r].length;
					var aItems = [];
					mRuns[r].forEach(function (s) { s.items.forEach(function (l) { aItems.push(l.ItemUuid); }); });
					return Api.deleteStos(r, aItems, bWhole);
				});
			}, Promise.resolve()).then(function () {
				that.byId("stoTable").removeSelections(true);
				that.onSelectionChange();
				that._oPool = null;
				return that._load();
			}).then(function () {
				that._strip("Success", aSel.length + " STO(s) deleted: " + aSel.map(function (s) { return s.tempId; }).join(", ") + ".");
			}).catch(function (e) {
				that._strip("Error", "Delete failed: " + e.message);
				that._load();
			}).finally(function () {
				oUi.setProperty("/idle", true);
				oUi.setProperty("/busy", false);
			});
		},

		/* Simulate: SAP checks the selected STOs again, nothing is posted */
		onSimulate: function () {
			var aSel = this._selected().filter(function (s) { return s.code !== "P" && s.code !== "Q"; });
			var that = this, oUi = this._oUi;
			if (!aSel.length) { return; }
			var aRuns = aSel.map(function (s) { return s.runUuid; }).filter(function (r, i, a) { return a.indexOf(r) === i; });
			oUi.setProperty("/idle", false);
			oUi.setProperty("/busy", true);
			this._strip("Information", "Simulating " + aSel.length + " STO(s) with SAP. Nothing is posted...");
			aRuns.reduce(function (p, r) {
				return p.then(function () { return Api.check(r).then(function () { return Api.waitForRun(r); }); });
			}, Promise.resolve()).then(function () {
				return that._load();
			}).then(function () {
				var aKeys = aSel.map(function (s) { return s.runUuid + "|" + s.seq; });
				var aNow = that._aAll.filter(function (s) { return aKeys.indexOf(s.runUuid + "|" + s.seq) >= 0; });
				var nReady = aNow.filter(function (s) { return s.code === "OK" || s.code === "OW"; }).length;
				that._strip(nReady === aNow.length ? "Success" : "Warning", "Simulated " + aNow.length + " STO(s) - nothing posted. " +
					nReady + " ready to post" + (nReady < aNow.length ? ", " + (aNow.length - nReady) + " with errors." : "."));
			}).catch(function (e) {
				that._strip("Error", e.message);
				that._load();
			}).finally(function () {
				oUi.setProperty("/idle", true);
				oUi.setProperty("/busy", false);
			});
		},

		onPost: function () {
			var aSel = this._selected().filter(function (s) { return s.code === "OK" || s.code === "OW" || s.code === "X"; });
			var that = this, oUi = this._oUi;
			if (!aSel.length) { return; }
			var nSkip = this._selected().length - aSel.length;
			// last check before anything goes to SAP: old STOs the files were made from, identical uploads, same lines elsewhere
			var aRuns = aSel.map(function (s) { return s.runUuid; }).filter(function (r, i, a) { return a.indexOf(r) === i; });
			oUi.setProperty("/busy", true);
			Promise.all([
				this._freshPool().catch(function () { return that._aPool || that._aAll; }),
				Promise.all(aRuns.map(function (r) {
					return Api.readAttachment(r).then(Duplicates.readSources).catch(function () { return {}; });
				}))
			]).then(function (r) {
				var mSrc = {};
				aRuns.forEach(function (sRun, i) { mSrc[sRun] = r[1][i]; });
				return that._dupWarnings(aSel, r[0], mSrc);
			}).catch(function () { return []; }).then(function (aWarn) {
				oUi.setProperty("/busy", false);
				that._openPost(aSel, nSkip, aWarn);
			});
		},

		/* sentences for the Post dialog banner */
		_dupWarnings: function (aSel, aPool, mSrc) {
			var o = Duplicates.analyse(aSel, aPool, mSrc), aOut = [], mSel = {};
			aSel.forEach(function (s) { mSel[s.runUuid + "|" + s.seq] = true; });
			aSel.forEach(function (s) {
				var oHit = o.sto[s.runUuid + "|" + s.seq];
				if (!oHit) { return; }
				oHit.src.forEach(function (x) {
					var bBoth = mSel[x.sto.runUuid + "|" + x.sto.seq];
					aOut.push(s.tempId + " was made from " + x.sto.tempId + (x.open
						? (bBoth ? " - both are selected now, so the goods would be ordered twice." : ", which is still in the list and not posted.")
						: ", which is already posted" + (x.sto.sto ? " as STO " + x.sto.sto : "") + "."));
				});
				oHit.line.forEach(function (x) {
					aOut.push(s.tempId + ": " + x.rows.length + " line(s) are the same as " + x.sto.tempId +
						(mSel[x.sto.runUuid + "|" + x.sto.seq] ? " (also selected now)." : " (not posted)."));
				});
			});
			var mDone = {};
			aSel.forEach(function (s) {
				if (mDone[s.runUuid] || !o.same[s.runUuid]) { return; }
				mDone[s.runUuid] = true;
				Duplicates.sameText(o.same[s.runUuid]).forEach(function (t) { aOut.push(Duplicates.head(s.tempId) + ": " + t); });
			});
			return aOut;
		},

		_openPost: function (aSel, nSkip, aWarn) {
			var that = this;
			var nLines = aSel.reduce(function (n, s) { return n + s.items.filter(function (l) { return l.Status !== "P"; }).length; }, 0);
			var aPlants = Array.from(new Set(aSel.map(function (s) { return s.plants; }).join(", ").split(", ").filter(Boolean))).sort();
			var fnKpi = function (sLabel, v) {
				return new VBox({ items: [new Label({ text: sLabel }), new Title({ text: String(v), level: "H3" })] }).addStyleClass("cfaKpi");
			};
			var aContent = [];
			if (aWarn && aWarn.length) {
				aContent.push(new MessageStrip({
					type: "Warning", showIcon: true,
					text: "Possible duplicates - check before posting:\n" + aWarn.slice(0, 8).map(function (t) { return "• " + t; }).join("\n") +
						(aWarn.length > 8 ? "\n• ... and " + (aWarn.length - 8) + " more" : "")
				}).addStyleClass("sapUiSmallMarginBottom"));
			}
			aContent.push(new HBox({ items: [fnKpi("STOs", aSel.length), fnKpi("Lines", nLines), fnKpi("Receiving plants", aPlants.length)] })
				.addStyleClass("sapUiSmallMarginBottom"));
			aContent.push(new Text({ text: "Receiving plants: " + aPlants.join(", ") + "\nSTOs: " + aSel.map(function (s) { return s.tempId; }).join(", ") +
				(nSkip ? "\n\n" + nSkip + " selected STO(s) are not ready (errors, not simulated or already posted) and are not included." : "") }));
			var bWarn = !!(aWarn && aWarn.length);
			var oDlg = new Dialog({
				title: "Post " + aSel.length + " STO(s) to SAP?",
				type: "Message",
				state: bWarn ? "Warning" : "None",
				contentWidth: bWarn ? "36rem" : "28rem",
				content: aContent,
				beginButton: new Button({ text: bWarn ? "Post Anyway" : "Post", type: "Emphasized", press: function () { oDlg.close(); that._doPost(aSel); } }),
				endButton: new Button({ text: "Cancel", press: function () { oDlg.close(); } }),
				afterClose: function () { oDlg.destroy(); }
			});
			this.getView().addDependent(oDlg);
			oDlg.open();
		},

		_doPost: function (aSel) {
			var that = this, oUi = this._oUi;
			oUi.setProperty("/idle", false);
			oUi.setProperty("/busy", true);
			this._strip("Information", "Posting " + aSel.length + " STO(s)...");
			// one STO at a time, waiting for each to finish, so no line is ever posted twice
			aSel.reduce(function (p, s) {
				return p.then(function () {
					var oLine = s.items.find(function (l) { return l.Status !== "P"; });
					return Api.postSequence(oLine).then(function () { return Api.waitForRun(s.runUuid); });
				});
			}, Promise.resolve()).then(function () {
				that._oPool = null;
				return that._load();
			}).then(function () {
				var aKeys = aSel.map(function (s) { return s.runUuid + "|" + s.seq; });
				var aNow = that._aAll.filter(function (s) { return aKeys.indexOf(s.runUuid + "|" + s.seq) >= 0; });
				var nOk = aNow.filter(function (s) { return s.code === "P"; }).length;
				that._strip(nOk === aNow.length ? "Success" : "Warning",
					nOk + " of " + aNow.length + " STO(s) posted." + (nOk < aNow.length ? " The others still have errors - open them to fix." : ""));
			}).catch(function (e) {
				that._strip("Error", e.message);
				that._load();
			}).finally(function () {
				oUi.setProperty("/idle", true);
				oUi.setProperty("/busy", false);
			});
		},

		/* ---------------- table settings and export ---------------- */
		onColumnSettings: function () {
			var oTable = this.byId("stoTable");
			var aCols = oTable.getColumns(), fnGridSet = this._gridLines.bind(this), fnDirty = this._vmDirty.bind(this);
			var oList = new List({ mode: "MultiSelect", includeItemNavigation: true });
			aCols.forEach(function (c, i) {
				oList.addItem(new StandardListItem({ title: c.getHeader().getText() || c.getHeader().getTooltip() || "", selected: c.getVisible() }).data("col", i));
			});
			var oDlg = new Dialog({
				title: "Columns", contentWidth: "22rem", content: [oList],
				beginButton: new Button({ text: "OK", type: "Emphasized", press: function () {
					oList.getItems().forEach(function (it) { aCols[it.data("col")].setVisible(it.getSelected()); }); setTimeout(fnGridSet, 50); fnDirty();
					oDlg.close();
				} }),
				endButton: new Button({ text: "Cancel", press: function () { oDlg.close(); } }),
				afterClose: function () { oDlg.destroy(); }
			});
			this.getView().addDependent(oDlg);
			oDlg.open();
		},

		onExport: function () {
			var aRows = (this._oUi.getProperty("/stos") || []).map(function (s) {
				return { tempId: s.tempId, seq: s.seq, status: s.statusText, sto: s.sto || "", orderType: s.orderType,
					plants: s.plants, lines: s.lines, userName: s.userName, userId: s.userId, uploadedAt: s.uploadedAt,
					message: [s.msgSummary, s.message].filter(Boolean).join(" - ") };
			});
			if (!aRows.length) { MessageToast.show("Nothing to export."); return; }
			var aCols = [["Temporary ID", "tempId"], ["Sequence", "seq"], ["Status", "status"], ["STO", "sto"],
				["Order Type", "orderType"], ["Receiving Plant", "plants"], ["Lines", "lines"], ["Uploaded By", "userName"], ["User ID", "userId"],
				["Uploaded At", "uploadedAt"], ["Message", "message"]].map(function (c) { return { label: c[0], property: c[1], type: "string" }; });
			sap.ui.require(["sap/ui/export/Spreadsheet"], function (Spreadsheet) {
				var oSheet = new Spreadsheet({ workbook: { columns: aCols }, dataSource: aRows, fileName: "IHS STO uploads.xlsx", worker: false });
				oSheet.build().finally(function () { oSheet.destroy(); });
			});
		},

		/* ---------------- log ---------------- */
		onShowLog: function () {
			var that = this;
			var aSel = this._selected();
			var aStos = aSel.length ? aSel : (this._sLastRun ? this._aAll.filter(function (s) { return s.runUuid === that._sLastRun; }) : this._oUi.getProperty("/stos"));
			Messages.open(this.getView(), "Log - " + aStos.length + " STO(s)", aStos.map(function (s) { return that._msgSet(s); }));
		}
	});
});
