sap.ui.define([
	"sap/fe/core/PageController",
	"sap/ui/model/json/JSONModel",
	"sap/m/MessageBox",
	"sap/m/MessageToast",
	"sap/ui/core/format/DateFormat",
	"massupload/sto/ext/Api",
	"massupload/sto/ext/Messages",
	"massupload/sto/ext/controller/Upload.controller",
	"massupload/sto/ext/ValueHelp",
	"sap/m/Dialog",
	"sap/m/Input",
	"sap/m/Label",
	"sap/m/VBox",
	"sap/m/Text",
	"sap/m/Button"
], function (PageController, JSONModel, MessageBox, MessageToast, DateFormat, Api, Messages, UploadController, ValueHelp) {
	"use strict";

	var EDITABLE = ["OrderType", "Product", "Plant", "POQuantity", "GIQuantity", "PurchasingGroup",
		"CostCenter", "WBSElement", "GLAccount", "ItemText",
		"DeliveryName1", "DeliveryName2", "DeliveryStreet", "DeliveryHouseNumber", "DeliveryCity",
		"DeliveryPostalCode", "DeliveryRegion", "DeliveryCountry"];
	var ADDR = [["DeliveryName1", "Name", 40], ["DeliveryName2", "Name 2 (attention / site)", 40], ["DeliveryStreet", "Street", 60],
		["DeliveryHouseNumber", "House number", 10], ["DeliveryCity", "Suburb", 40], ["DeliveryPostalCode", "Postcode", 10],
		["DeliveryRegion", "State (VIC, NSW, ...)", 3], ["DeliveryCountry", "Country", 3]];
	function addrText(l) {
		if (!l.DeliveryName1 && !l.DeliveryStreet && !l.DeliveryCity && !l.DeliveryPostalCode && !l.DeliveryName2) { return "Plant address"; }
		return [l.DeliveryName1, [l.DeliveryHouseNumber, l.DeliveryStreet].filter(Boolean).join(" "),
			[l.DeliveryCity, l.DeliveryRegion, l.DeliveryPostalCode].filter(Boolean).join(" ")].filter(Boolean).join(", ");
	}
	var oDT = DateFormat.getDateTimeInstance({ style: "medium" });
	// same naming as Upload General Journal Entries: "UPLD_ 2026-11-30 12:16:33(5733280)_001" (upload time, UTC)
	function uplId(sTs) {
		var m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2}:\d{2})(?:\.(\d+))?/.exec(sTs || "");
		return m ? "UPLD_ " + m[1] + " " + m[2] + "(" + ((m[3] || "") + "0000000").slice(0, 7) + ")" : "UPLD_";
	}
	// fields SAP stores with leading zeros (10 digits)
	var ALPHA = ["CostCenter", "GLAccount"];
	function pad(n, l) { n = String(n || ""); while (n.length < l) { n = "0" + n; } return n; }

	return PageController.extend("massupload.sto.ext.controller.StoEdit", {

		onInit: function () {
			PageController.prototype.onInit.apply(this, arguments);
			// column lines on the items table (same rule as the upload list)
			if (!document.getElementById("appGridStyle")) {
				var oGs = document.createElement("style");
				oGs.id = "appGridStyle";
				oGs.textContent = ".appGrid .sapMListTblCell,.appGrid .sapMListTblHeaderCell,.appGrid .sapMListTblSelCol,.appGrid .sapMListTblHighlightCell+.sapMListTblSelCol" + "{border-right:1px solid var(--sapList_BorderColor,#e5e5e5)}" + ".appGrid .sapMListTblHeaderCell{border-bottom:1px solid var(--sapList_HeaderBorderColor,#a8b2bd)}";
				document.head.appendChild(oGs);
			}
			// title row wraps on phones instead of squeezing the title and the total
			if (!document.getElementById("appEditStyle")) {
				var oEs = document.createElement("style");
				oEs.id = "appEditStyle";
				oEs.textContent = ".appEditHead{min-height:3.5rem;padding:0.25rem 0;gap:0.25rem 0.75rem}.appEditHead .sapMTitle{line-height:1.4}" +
					".appEditQty{margin-left:auto;color:var(--sapContent_LabelColor,#556b82)}" +
					"@media (max-width:899px){.appEditHint{display:none!important}}" +
					".sapMListTblSubCntRow:has(> .sapMListTblSubCntVal > :is(.sapMText:empty,.sapUiHiddenPlaceholder):only-child){display:none}";
				document.head.appendChild(oEs);
			}
			this._oUi = new JSONModel({ items: [], busy: false, editable: false, dirty: false });
			this.getView().setModel(this._oUi, "ui");
			this.getAppComponent().getRouter().getRoute("StoEdit").attachPatternMatched(this._onMatched, this);
		},

		_onMatched: function (oEvent) {
			this._bErrOnly = false;
			var a = oEvent.getParameter("arguments");
			this._sRun = a.run;
			this._sSeq = a.seq;
			this._oUi.setProperty("/stripText", "");
			this._load();
		},

		_load: function () {
			var that = this, oUi = this._oUi;
			oUi.setProperty("/busy", true);
			return Promise.all([Api.readRun(this._sRun), Api.readRunLines(this._sRun), Api.readUploaders().catch(function () { return []; }),
				Api.readMessages([this._sRun], Number(this._sSeq)).catch(function () { return []; })])
				.then(function (r) {
					var oRun = r[0], mUsers = {};
					that._aMsgs = r[3];
					r[2].forEach(function (u) { mUsers[u.UserID] = u.UserName; });
					var aItems = r[1].filter(function (l) { return String(l.SequenceNo) === String(that._sSeq); });
					that._mOrig = {};
					aItems.forEach(function (l) {
						// cost centre and G/L without leading zeros on screen (they are put back when saving)
						var mRaw = {};
						ALPHA.forEach(function (f) { mRaw[f] = l[f] || ""; l[f] = String(l[f] || "").replace(/^0+(?=\d)/, ""); });
						// per line: its own messages as a short summary, the cause first (as ME21N lists them per item)
						var aMine = that._aMsgs.filter(function (m) { return m.RowNo === l.RowNo; });
						var oFirst = aMine.find(function (m) { return m.Severity === "E"; }) || aMine.find(function (m) { return m.Severity === "W"; });
						l.msgSummary = Messages.summary(aMine);
						l.addrText = addrText(l);
						l.msgFirst = oFirst ? oFirst.MessageText : (l.Status === "P" ? "" : l.Message);
						// the line that causes the hold, not the lines held only because of it
						l.isCause = l.Status === "E" && !/^Not processed/.test(l.msgFirst || l.Message || "");
						var o = {};
						EDITABLE.forEach(function (f) { o[f] = ALPHA.indexOf(f) >= 0 ? mRaw[f] : l[f]; });
						that._mOrig[l.ItemUuid] = o;
					});
					var has = function (s) { return aItems.some(function (l) { return l.Status === s; }); };
					var bPosted = aItems.length && aItems.every(function (l) { return l.Status === "P"; });
					var bBusy = has("Q") || has("R");
					var f = aItems[0] || {};
					var sTemp = uplId(oRun.CreatedAt) + "_" + pad(that._sSeq, 3);
					var mState = bPosted ? ["Posted", "Success", "sap-icon://sys-enter-2"]
						: bBusy ? ["Processing", "Information", "sap-icon://pending"]
						: has("E") ? ["Held - error", "Error", "sap-icon://error"]
						: has("W") ? ["Held - warning", "Warning", "sap-icon://alert"]
						: ["Held", "None", "sap-icon://lateness"];
					oUi.setData(Object.assign(oUi.getData(), {
						title: (bPosted ? "Stock Transport Order " + (f.StockTransportOrder || "") : "Edit Stock Transport Order") + " - " + sTemp,
						tempId: sTemp, seq: that._sSeq,
						statusText: mState[0], state: mState[1], icon: mState[2],
						sto: Array.from(new Set(aItems.map(function (l) { return l.StockTransportOrder; }).filter(Boolean))).join(", "),
						pgUsed: Array.from(new Set(aItems.map(function (l) { return l.DerivedPurchasingGroup; }).filter(Boolean))).join(", ") || "(set when checked)",
						uploadedBy: mUsers[f.CreatedBy] ? mUsers[f.CreatedBy] + " (" + f.CreatedBy + ")" : (f.CreatedBy || ""),
						uploadedAt: f.CreatedAt ? oDT.format(new Date(f.CreatedAt)) : "",
						fileName: oRun.FileName,
						totalQty: aItems.reduce(function (s, l) { return s + Number(l.POQuantity || 0); }, 0),
						items: aItems,
						editable: !bPosted && !bBusy,
						dirty: false,
						msgCount: that._aMsgs.length,
						msgType: that._aMsgs.some(function (m) { return m.Severity === "E"; }) ? "Reject"
							: that._aMsgs.some(function (m) { return m.Severity === "W"; }) ? "Attention" : "Default"
					}));
					oUi.setProperty("/selCount", 0);
					var oTbl = that.byId("itemTable");
					if (oTbl && oTbl.removeSelections) { oTbl.removeSelections(true); }
					oUi.setProperty("/causeCount", aItems.filter(function (l) { return l.isCause; }).length);
					if (!oUi.getProperty("/causeCount")) { that._bErrOnly = false; }
					oUi.setProperty("/errOnly", !!that._bErrOnly);
					that._applyErrFilter();
					that._refreshProducts();
					if (bBusy) { that._iPoll = setTimeout(that._load.bind(that), 3000); }
				})
				.catch(function (e) { MessageBox.error(e.message); })
				.finally(function () { oUi.setProperty("/busy", false); });
		},

		/* errors only: show just the lines that cause the hold */
		onErrorsOnly: function (oEvent) {
			this._bErrOnly = oEvent.getParameter("pressed");
			this._applyErrFilter();
		},
		_applyErrFilter: function () {
			var oB = this.byId("itemTable").getBinding("items");
			if (!oB) { return; }
			oB.filter(this._bErrOnly ? [new sap.ui.model.Filter("isCause", "EQ", true)] : []);
		},
		onFirstError: function () {
			var oItem = this.byId("itemTable").getItems().find(function (it) {
				var c = it.getBindingContext("ui"); return c && c.getProperty("isCause");
			});
			if (!oItem || !oItem.getDomRef()) { return; }
			oItem.getDomRef().scrollIntoView({ block: "center", behavior: "smooth" });
			var oIn = oItem.getDomRef().querySelector("input:not([readonly]):not([disabled])");
			if (oIn) { setTimeout(function () { oIn.focus(); }, 300); }
		},

		onChange: function () { this._oUi.setProperty("/dirty", true); },

		/* ---------- add a line to this STO: it copies the STO's order type, plant, purchasing group and account assignment ---------- */
		onAddLine: function () {
			var that = this, oUi = this._oUi, sRun = this._sRun;
			if (!oUi.getProperty("/editable")) { return; }
			var aItems = oUi.getProperty("/items") || [], f = aItems[0] || {}, o = (f.ItemUuid && this._mOrig[f.ItemUuid]) || {};
			var oData = { SequenceNo: f.SequenceNo !== undefined ? f.SequenceNo : Number(this._sSeq) };
			EDITABLE.forEach(function (k) {
				if (["Product", "POQuantity", "GIQuantity", "ItemText"].indexOf(k) < 0 && o[k] !== undefined && o[k] !== null && o[k] !== "") { oData[k] = o[k]; }
			});
			// a new line has no errors yet, so "Errors only" would hide it - switch that filter off
			this._bErrOnly = false;
			oUi.setProperty("/busy", true);
			oUi.setProperty("/stripType", "Information");
			oUi.setProperty("/stripText", "Adding a line...");
			this._save().then(function () { return Api.addLine(sRun, oData); }).then(function (oNew) {
				that._sNewItem = oNew && oNew.ItemUuid;
				return that._load();
			}).then(function () {
				var aNow = oUi.getProperty("/items") || [], oL = aNow.find(function (l) { return l.ItemUuid === that._sNewItem; });
				oUi.setProperty("/stripType", "Information");
				oUi.setProperty("/stripText", "Row " + (oL ? oL.RowNo : "") + " added at the bottom with this STO's order type, plant and account assignment. Enter the product and quantity, then choose Simulate.");
				var oTbl = that.byId("itemTable"), aRows = oTbl ? oTbl.getItems() : [];
				var oRow = aRows.find(function (r) { var c = r.getBindingContext("ui"); return c && c.getObject().ItemUuid === that._sNewItem; });
				if (oRow) { setTimeout(function () { oRow.getDomRef() && oRow.getDomRef().scrollIntoView({ block: "center" }); oRow.focus(); }, 300); }
				MessageToast.show("Row " + (oL ? oL.RowNo : "") + " added");
			}).catch(function (e) {
				oUi.setProperty("/stripType", "Error");
				oUi.setProperty("/stripText", "Line not added: " + e.message);
				MessageBox.error("The line was not added.\n\n" + e.message);
			}).finally(function () { oUi.setProperty("/busy", false); });
		},

		/* ---------- delete single lines of this STO (for good), only while nothing is posted ---------- */
		onSelChange: function () {
			this._oUi.setProperty("/selCount", this.byId("itemTable").getSelectedItems().length);
		},
		onDeleteRow: function (oEvent) {
			this._askDelete([oEvent.getSource().getBindingContext("ui").getObject()]);
		},
		onDeleteSelected: function () {
			this._askDelete(this.byId("itemTable").getSelectedItems().map(function (it) { return it.getBindingContext("ui").getObject(); }));
		},
		_askDelete: function (aLines) {
			var that = this;
			aLines = aLines.filter(function (l) { return l.Status !== "P"; });
			if (!aLines.length || !this._oUi.getProperty("/editable")) { return; }
			var nAll = (this._oUi.getProperty("/items") || []).length, bAll = aLines.length >= nAll;
			var sList = aLines.slice(0, 15).map(function (l) {
				return "Row " + l.RowNo + " - " + (l.Product || "(no product)") + ", qty " + (l.POQuantity || 0) + " to plant " + (l.Plant || "");
			}).join("\n") + (aLines.length > 15 ? "\n... and " + (aLines.length - 15) + " more" : "");
			MessageBox.warning((bAll ? "Every line of this STO is ticked, so the whole STO " + this._oUi.getProperty("/tempId") + " will be deleted.\n\n"
				: "Delete " + aLines.length + " of " + nAll + " line(s) from this STO?\n\n") + sList +
				"\n\nDeleted lines are removed for good and can't be brought back - upload them again if needed." +
				(bAll ? "" : " The rest of the STO is simulated again straight after."), {
				title: bAll ? "Delete STO" : "Delete lines",
				actions: [MessageBox.Action.DELETE, MessageBox.Action.CANCEL],
				emphasizedAction: MessageBox.Action.DELETE,
				onClose: function (a) { if (a === MessageBox.Action.DELETE) { that._doDeleteLines(aLines, bAll); } }
			});
		},
		_doDeleteLines: function (aLines, bAll) {
			var that = this, sRun = this._sRun, oUi = this._oUi;
			var aUuid = aLines.map(function (l) { return l.ItemUuid; });
			var sRows = aLines.map(function (l) { return l.RowNo; }).join(", ");
			if (bAll) {
				oUi.setProperty("/busy", true);
				this._save().then(function () { return Api.readRunLines(sRun); }).then(function (aRun) {
					// the last STO of the upload takes the upload with it
					var bWholeRun = aRun.every(function (l) { return aUuid.indexOf(l.ItemUuid) >= 0; });
					return Api.deleteStos(sRun, aUuid, bWholeRun);
				}).then(function () {
					oUi.setProperty("/dirty", false);
					MessageToast.show("STO " + oUi.getProperty("/tempId") + " deleted.");
					clearTimeout(that._iPoll);
					that.getAppComponent().getRouter().navTo("Upload");
				}).catch(function (e) {
					oUi.setProperty("/stripType", "Error");
					oUi.setProperty("/stripText", "Not deleted: " + e.message);
					that._load();
				}).finally(function () { oUi.setProperty("/busy", false); });
				return;
			}
			this._run("Deleting row(s) " + sRows + " and simulating the rest of the STO again - nothing is posted...", function () {
				return Api.deleteStos(sRun, aUuid, false).then(function () { return Api.check(sRun); });
			}, function () {
				var s = that._summary();
				oUi.setProperty("/stripType", s.e ? "Error" : s.w ? "Warning" : "Success");
				oUi.setProperty("/stripText", "Row(s) " + sRows + " deleted. " + (s.e ? s.e + " line(s) still have errors." :
					s.w ? "No errors. " + s.w + " line(s) with warnings - you can post." : "No errors - ready to post."));
			});
		},

		/* a field with a search help changed: tidy the value, then refresh what depends on it */
		onFieldChange: function (oEvent) {
			var oSrc = oEvent.getSource(), sField = oSrc.data("field"), oCtx = oSrc.getBindingContext("ui");
			var sPath = oCtx.getPath(), oM = oCtx.getModel(), l = oCtx.getObject();
			if (sField === "Product" || sField === "Plant" || sField === "WBSElement") {
				oM.setProperty(sPath + "/" + sField, String(l[sField] || "").trim().toUpperCase());
			}
			if (sField === "OrderType" && l.OrderType === "Inventory") {
				// inventory carries no account assignment
				["CostCenter", "WBSElement", "GLAccount"].forEach(function (f) { oM.setProperty(sPath + "/" + f, ""); });
			}
			if (sField === "CostCenter" && l.CostCenter) { oM.setProperty(sPath + "/WBSElement", ""); }
			if (sField === "WBSElement" && l.WBSElement) { oM.setProperty(sPath + "/CostCenter", ""); }
			this._oUi.setProperty("/dirty", true);
			if (sField === "Product" || sField === "Plant" || sField === "OrderType") { this._refreshProducts(); }
		},

		onValueHelp: function (oEvent) {
			var that = this, oSrc = oEvent.getSource(), sField = oSrc.data("field"), oCtx = oSrc.getBindingContext("ui");
			var l = oCtx.getObject();
			ValueHelp.open(this.getView(), sField, { Plant: l.Plant, value: oSrc.getValue() }, function (r) {
				var mKey = { Product: "Product", Plant: "Plant", PurchasingGroup: "PurchasingGroup", CostCenter: "CostCenter",
					WBSElement: "WBSElement", GLAccount: "GLAccount" };
				oCtx.getModel().setProperty(oCtx.getPath() + "/" + sField, r[mKey[sField]]);
				oSrc.fireChange({ value: r[mKey[sField]] });
			});
		},

		onSuggest: function (oEvent) {
			var oSrc = oEvent.getSource(), l = oSrc.getBindingContext("ui").getObject();
			ValueHelp.suggest(oSrc, oSrc.data("field"), { Plant: l.Plant }, oEvent.getParameter("suggestValue"));
		},

		/* product details from the product master for every line: description, unit, consumable at the receiving plant */
		_refreshProducts: function () {
			var oUi = this._oUi, aItems = oUi.getProperty("/items") || [];
			ValueHelp.products(aItems).then(function (m) {
				aItems.forEach(function (l, i) {
					var sP = "/items/" + i + "/", r = m[l.Product + "|" + l.Plant];
					if (!l.Product) {
						oUi.setProperty(sP + "prodText", ""); oUi.setProperty(sP + "prodState", "None"); return;
					}
					if (!r) {
						oUi.setProperty(sP + "prodText", "");
						oUi.setProperty(sP + "prodState", "Error");
						oUi.setProperty(sP + "prodStateText", l.Plant ? "Product " + l.Product + " is not set up for plant " + l.Plant + "."
							: "Enter the receiving plant.");
						return;
					}
					oUi.setProperty(sP + "prodText", [r.ProductDescription, r.BaseUnit,
						(r.ConsumableIndicator ? "Consumable" : "Inventory") + " at " + l.Plant].filter(Boolean).join(" · "));
					var bMismatch = r.ConsumableIndicator && l.OrderType === "Inventory";
					oUi.setProperty(sP + "prodState", bMismatch ? "Warning" : "None");
					oUi.setProperty(sP + "prodStateText", bMismatch
						? l.Product + " is a consumable at plant " + l.Plant + " - choose Consumables and a cost center or WBS element." : "");
				});
			}).catch(function () { /* details are a help only */ });
		},

		// delivery address per line: blank = the plant address; filled = this address goes on the STO item and the delivery
		onAddress: function (oEvent) {
			var that = this, oCtx = oEvent.getSource().getBindingContext("ui"), l = oCtx.getObject();
			var bEdit = this._oUi.getProperty("/editable") && l.Status !== "P";
			var oTmp = new JSONModel({});
			ADDR.forEach(function (a) { oTmp.setProperty("/" + a[0], l[a[0]] || ""); });
			if (!oTmp.getProperty("/DeliveryCountry")) { oTmp.setProperty("/DeliveryCountry", "AU"); }
			var aContent = [new sap.m.Text({ text: "Leave Name, Street, Suburb and Postcode blank to deliver to the plant address." })
				.addStyleClass("sapUiSmallMarginBottom")];
			if (bEdit) {
				// start from an address SAP already holds (a plant or a store), then change what is different
				aContent.push(new sap.m.Button({
					text: "Copy a plant or store address", icon: "sap-icon://addresses", type: "Ghost",
					press: function () {
						ValueHelp.open(that.getView(), "Address", { Plant: l.Plant }, function (r) {
							oTmp.setProperty("/DeliveryName1", r.Name1 || r.LocationName || "");
							oTmp.setProperty("/DeliveryName2", r.Name2 || "");
							oTmp.setProperty("/DeliveryStreet", r.StreetName || "");
							oTmp.setProperty("/DeliveryHouseNumber", r.HouseNumber || "");
							oTmp.setProperty("/DeliveryCity", r.CityName || "");
							oTmp.setProperty("/DeliveryPostalCode", r.PostalCode || "");
							oTmp.setProperty("/DeliveryRegion", r.Region || "");
							oTmp.setProperty("/DeliveryCountry", r.Country || "AU");
						});
					}
				}).addStyleClass("sapUiSmallMarginBottom"));
			}
			ADDR.forEach(function (a) {
				aContent.push(new sap.m.Label({ text: a[1], labelFor: "appAdr" + a[0] }));
				var oInp = new sap.m.Input("appAdr" + a[0], { value: "{/" + a[0] + "}", maxLength: a[2], editable: bEdit });
				if (a[0] === "DeliveryRegion" && bEdit) {
					oInp.setShowValueHelp(true);
					oInp.attachValueHelpRequest(function () {
						ValueHelp.open(that.getView(), "DeliveryRegion", { DeliveryCountry: oTmp.getProperty("/DeliveryCountry") },
							function (r) { oTmp.setProperty("/DeliveryRegion", r.Region); });
					});
				}
				aContent.push(oInp);
			});
			var oDlg = new sap.m.Dialog({
				title: "Delivery address - row " + l.RowNo,
				contentWidth: "28rem",
				content: [new sap.m.VBox({ items: aContent }).addStyleClass("sapUiSmallMargin")],
				beginButton: new sap.m.Button({
					text: "OK", type: "Emphasized", visible: bEdit,
					press: function () {
						var o = oTmp.getData();
						var bAny = ["DeliveryName1", "DeliveryName2", "DeliveryStreet", "DeliveryHouseNumber", "DeliveryCity", "DeliveryPostalCode", "DeliveryRegion"]
							.some(function (f) { return String(o[f] || "").trim(); });
						ADDR.forEach(function (a) {
							var v = String(o[a[0]] || "").trim();
							if (a[0] === "DeliveryCity" || a[0] === "DeliveryRegion" || a[0] === "DeliveryCountry") { v = v.toUpperCase(); }
							if (!bAny) { v = ""; }
							oCtx.getModel().setProperty(oCtx.getPath() + "/" + a[0], v);
						});
						oCtx.getModel().setProperty(oCtx.getPath() + "/addrText", addrText(oCtx.getObject()));
						that._oUi.setProperty("/dirty", true);
						oDlg.close();
					}
				}),
				endButton: new sap.m.Button({ text: bEdit ? "Cancel" : "Close", press: function () { oDlg.close(); } }),
				afterClose: function () { oDlg.destroy(); }
			});
			oDlg.setModel(oTmp);
			this.getView().addDependent(oDlg);
			oDlg.open();
		},

		_changes: function () {
			var that = this;
			return this._oUi.getProperty("/items").map(function (l) {
				var o = that._mOrig[l.ItemUuid], c = {};
				EDITABLE.forEach(function (f) {
					// cost centre and G/L go back with leading zeros; a value stored without them is corrected too
					var v = l[f] === null ? "" : l[f];
					if (ALPHA.indexOf(f) >= 0 && /^\d+$/.test(String(v).trim())) { v = ("0000000000" + String(v).trim()).slice(-10); }
					if (String(v) !== String(o[f] === null ? "" : o[f])) { c[f] = ALPHA.indexOf(f) >= 0 ? v : l[f]; }
				});
				return { ItemUuid: l.ItemUuid, changes: c };
			}).filter(function (x) { return Object.keys(x.changes).length; });
		},

		_save: function () {
			return Api.saveLines(this._sRun, this._changes());
		},

		_run: function (sBusyText, fnAction, fnDone) {
			var that = this, oUi = this._oUi;
			oUi.setProperty("/busy", true);
			oUi.setProperty("/stripType", "Information");
			oUi.setProperty("/stripText", sBusyText);
			this._save()
				.then(fnAction)
				.then(function () { return Api.waitForRun(that._sRun); })
				.then(function () { return that._load(); })
				.then(fnDone)
				.then(function () {
					if (that._aMsgs.some(function (m) { return m.Severity === "E" || m.Severity === "W"; })) { that.onMessages(); }
				})
				.catch(function (e) {
					oUi.setProperty("/stripType", "Error");
					oUi.setProperty("/stripText", e.message);
					that._load();
				})
				.finally(function () { oUi.setProperty("/busy", false); });
		},

		_summary: function () {
			var a = this._oUi.getProperty("/items");
			var nE = a.filter(function (l) { return l.Status === "E"; }).length;
			var nW = a.filter(function (l) { return l.Status === "W"; }).length;
			var nP = a.filter(function (l) { return l.Status === "P"; }).length;
			return { e: nE, w: nW, p: nP, n: a.length };
		},

		onHold: function () {
			var that = this, oUi = this._oUi;
			oUi.setProperty("/busy", true);
			this._save().then(function () {
				MessageToast.show("Changes saved. The STO is held.");
				return that._load();
			}).catch(function (e) {
				oUi.setProperty("/stripType", "Error");
				oUi.setProperty("/stripText", e.message);
			}).finally(function () { oUi.setProperty("/busy", false); });
		},

		onCheck: function () {
			var that = this, sRun = this._sRun;
			this._run("Simulating with SAP - nothing is posted...", function () { return Api.check(sRun); }, function () {
				var s = that._summary(), oUi = that._oUi;
				oUi.setProperty("/stripType", s.e ? "Error" : s.w ? "Warning" : "Success");
				oUi.setProperty("/stripText", s.e ? s.e + " line(s) still have errors." :
					s.w ? "No errors. " + s.w + " line(s) with warnings - you can post." : "No errors - ready to post.");
			});
		},

		onPost: function () {
			var that = this;
			MessageBox.confirm("Post this STO to SAP?", {
				title: "Post STO",
				actions: [MessageBox.Action.OK, MessageBox.Action.CANCEL],
				emphasizedAction: MessageBox.Action.OK,
				onClose: function (sAction) { if (sAction === MessageBox.Action.OK) { that._doPost(); } }
			});
		},

		_doPost: function () {
			var that = this;
			this._run("Posting the STO...", function () {
				// read the line again: saving changes gives it a new version (ETag), and the post needs the current one
				return Api.readRunLines(that._sRun).then(function (aLines) {
					var oLine = aLines.find(function (l) { return String(l.SequenceNo) === String(that._sSeq) && l.Status !== "P"; });
					return Api.postSequence(oLine);
				});
			}, function () {
				var s = that._summary(), oUi = that._oUi;
				if (s.p === s.n) {
					oUi.setProperty("/stripType", "Success");
					oUi.setProperty("/stripText", "Stock transport order " + oUi.getProperty("/sto") + " has been posted.");
				} else {
					oUi.setProperty("/stripType", "Error");
					oUi.setProperty("/stripText", "Not posted - SAP returned errors. Fix the lines marked in red and post again.");
				}
			});
		},

		onMessages: function () {
			var d = this._oUi.getData();
			Messages.open(this.getView(), "Messages - " + d.tempId, [{ title: d.tempId, messages: this._aMsgs || [],
				fallback: d.sto ? "Stock transport order " + d.sto + " created" : "No messages" }]);
		},

		onLineMessages: function (oEvent) {
			var l = oEvent.getSource().getBindingContext("ui").getObject();
			var aMine = (this._aMsgs || []).filter(function (m) { return m.RowNo === l.RowNo; });
			Messages.open(this.getView(), "Messages - row " + l.RowNo, [{ title: "Row " + l.RowNo, messages: aMine, fallback: l.Message }]);
		},

		onStoPress: function (oEvent) {
			UploadController.prototype.openStoLinks(this._oUi.getProperty("/sto").split(", ")[0], oEvent.getSource(), this.getView());
		},

		onBack: function () {
			var that = this;
			clearTimeout(this._iPoll);
			var fnGo = function () { that.getAppComponent().getRouter().navTo("Upload"); };
			if (this._oUi.getProperty("/dirty")) {
				MessageBox.confirm("Discard your unsaved changes?", {
					onClose: function (a) { if (a === MessageBox.Action.OK) { fnGo(); } }
				});
			} else { fnGo(); }
		}
	});
});
