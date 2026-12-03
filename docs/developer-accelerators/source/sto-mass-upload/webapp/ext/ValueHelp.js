sap.ui.define([
	"sap/ui/model/json/JSONModel",
	"sap/m/TableSelectDialog",
	"sap/m/Column",
	"sap/m/ColumnListItem",
	"sap/m/Text",
	"sap/ui/core/ListItem",
	"sap/m/Dialog",
	"sap/m/Button",
	"sap/m/OverflowToolbar",
	"sap/m/ToolbarSpacer",
	"sap/m/SearchField",
	"sap/m/SegmentedButton",
	"sap/m/SegmentedButtonItem",
	"sap/m/Label",
	"sap/m/Input",
	"sap/m/Table",
	"sap/m/ObjectStatus",
	"sap/m/OverflowToolbarLayoutData",
	"cfa/ihs/stoupl/ext/Api"
], function (JSONModel, TableSelectDialog, Column, ColumnListItem, Text, ListItem, Dialog, Button, OverflowToolbar, ToolbarSpacer,
	SearchField, SegmentedButton, SegmentedButtonItem, Label, Input, Table, ObjectStatus, OTLD, Api) {
	"use strict";

	function q(v) { return "'" + String(v || "").replace(/'/g, "''") + "'"; }
	function yesNo(v) { return v === true ? "Consumable" : "Inventory"; }

	/* One entry per field: the SAP lookup it reads, the key, the columns shown and the text after the key.
	   ctx = the line being edited (plant, country) so the list fits that line. */
	var CFG = {
		Product: {
			title: "Product", set: "ProductVH", key: "Product",
			cols: [["Product", "Product"], ["ProductDescription", "Description"], ["Plant", "Plant"],
				["ConsumableIndicator", "Consumable Indicator", yesNo], ["BaseUnit", "Unit"]],
			text: function (r) { return r.ProductDescription; },
			filter: function (c) { return c && c.Plant ? "Plant eq " + q(c.Plant) : ""; },
			hint: function (c) { return c && c.Plant ? "Products extended to plant " + c.Plant : "All plants"; }
		},
		Plant: {
			title: "Receiving Plant", set: "PlantVH", key: "Plant",
			cols: [["Plant", "Plant"], ["PlantName", "Name"]],
			text: function (r) { return r.PlantName; }, orderby: "Plant"
		},
		PurchasingGroup: {
			title: "Purchasing Group", set: "PurchasingGroupVH", key: "PurchasingGroup",
			cols: [["PurchasingGroup", "Purchasing Group"], ["PurchasingGroupName", "Name"]],
			text: function (r) { return r.PurchasingGroupName; }, orderby: "PurchasingGroup"
		},
		CostCenter: {
			title: "Cost Center", set: "CostCenterVH", key: "CostCenter",
			cols: [["CostCenter", "Cost Center"], ["CostCenterName", "Name"], ["CostCenterDescription", "Description"]],
			text: function (r) { return r.CostCenterDescription || r.CostCenterName; }, orderby: "CostCenter"
		},
		WBSElement: {
			title: "WBS Element", set: "WBSElementVH", key: "WBSElement",
			cols: [["WBSElement", "WBS Element"], ["WBSDescription", "Description"], ["ProcessingStatus", "Status", function (v) {
				return { "00": "Created", "10": "Created", "20": "Released", "30": "Locked", "40": "Technically completed", "42": "Closed" }[v] || v;
			}]],
			text: function (r) { return r.WBSDescription; }, orderby: "WBSElement"
		},
		GLAccount: {
			title: "G/L Account", set: "GLAccountVH", key: "GLAccount",
			cols: [["GLAccount", "G/L Account"], ["GLAccountName", "Name"], ["GLAccountLongName", "Long Name"]],
			text: function (r) { return r.GLAccountLongName || r.GLAccountName; }, orderby: "GLAccount",
			// consumables post to expense accounts only: the 6-series
			filter: function () { return "GLAccount ge '0060000000' and GLAccount le '0069999999'"; },
			hint: function () { return "Expense accounts (6-series) only"; }
		},
		DeliveryRegion: {
			title: "State", set: "RegionVH", key: "Region",
			cols: [["Region", "State"], ["RegionName", "Name"], ["Country", "Country"]],
			text: function (r) { return r.RegionName; }, orderby: "Region",
			filter: function (c) { return "Country eq " + q((c && c.DeliveryCountry) || "AU"); }
		},
		Address: {
			title: "Copy a plant or store address", set: "DeliveryAddressVH", key: "AddressID",
			cols: [["Plant", "Plant"], ["StorageLocation", "Store"], ["LocationName", "Location"], ["Name1", "Name"],
				["StreetName", "Street", function (v, r) { return [r.HouseNumber, v].filter(Boolean).join(" "); }],
				["CityName", "Suburb"], ["PostalCode", "Postcode"], ["Region", "State"]],
			text: function (r) { return r.LocationName; },
			filter: function (c) { return c && c.Plant && !c.allPlants ? "Plant eq " + q(c.Plant) : ""; },
			hint: function (c) { return c && c.Plant ? "Addresses for plant " + c.Plant + " - search to see other plants" : ""; }
		}
	};

	function cfg(sField) { return CFG[sField]; }

	function read(oCfg, mCtx, sSearch, iTop) {
		var sF = oCfg.filter ? oCfg.filter(mCtx) : "";
		return Api.vh(oCfg.set, { search: sSearch, filter: sF, top: iTop || 100, orderby: sSearch ? "" : oCfg.orderby })
			.then(function (a) {
				// a search across all plants when nothing matches the line's plant (address help only)
				if (!a.length && sSearch && sF && oCfg.set === "DeliveryAddressVH") {
					return Api.vh(oCfg.set, { search: sSearch, top: iTop || 100 });
				}
				return a;
			});
	}

	/* Product search: search text plus Plant and Consumable Indicator filters, one row per product and plant */
	function openProduct(oView, mCtx, fnPick) {
		var oModel = new JSONModel({ rows: [], search: (mCtx && mCtx.value) || "", plant: (mCtx && mCtx.Plant) || "", ind: "A", info: "" });
		var iSeq = 0, oDlg;
		function load() {
			var sPlant = String(oModel.getProperty("/plant") || "").trim().toUpperCase(), sInd = oModel.getProperty("/ind");
			var sSearch = oModel.getProperty("/search"), a = [];
			if (sPlant) { a.push("Plant eq " + q(sPlant)); }
			if (sInd === "C") { a.push("ConsumableIndicator eq true"); }
			if (sInd === "I") { a.push("ConsumableIndicator eq false"); }
			var iMine = ++iSeq;
			oDlg.setBusy(true);
			Api.vh("ProductVH", { search: sSearch, filter: a.join(" and "), top: 200, orderby: sSearch ? "" : "Product,Plant" })
				.then(function (r) {
					if (iMine !== iSeq) { return; }
					oModel.setProperty("/rows", r);
					oModel.setProperty("/info", r.length >= 200 ? "First 200 shown - narrow the search" : r.length + " found");
				}).catch(function (e) { oModel.setProperty("/rows", []); oModel.setProperty("/info", e.message); })
				.finally(function () { if (iMine === iSeq) { oDlg.setBusy(false); } });
		}
		function later() { clearTimeout(oDlg._t); oDlg._t = setTimeout(load, 350); }
		var oTable = new Table({
			mode: "SingleSelectMaster", sticky: ["ColumnHeaders"], growing: true, growingThreshold: 50,
			noDataText: "Nothing found - change the search, plant or consumable indicator",
			columns: [
				new Column({ width: "11rem", header: new Text({ text: "Product" }) }),
				new Column({ header: new Text({ text: "Description" }) }),
				new Column({ width: "6rem", header: new Text({ text: "Plant" }) }),
				new Column({ width: "11rem", header: new Text({ text: "Consumable Indicator" }) }),
				new Column({ width: "5rem", header: new Text({ text: "Unit" }) })
			],
			items: {
				path: "/rows",
				template: new ColumnListItem({
					vAlign: "Middle",
					cells: [
						new Text({ text: "{Product}", wrapping: false }),
						new Text({ text: "{ProductDescription}" }),
						new Text({ text: "{Plant}" }),
						new ObjectStatus({
							text: { path: "ConsumableIndicator", formatter: yesNo },
							state: { path: "ConsumableIndicator", formatter: function (v) { return v === true ? "Success" : "None"; } },
							icon: { path: "ConsumableIndicator", formatter: function (v) { return v === true ? "sap-icon://accept" : ""; } }
						}),
						new Text({ text: "{BaseUnit}" })
					]
				})
			},
			selectionChange: function (e) {
				var oItem = e.getParameter("listItem");
				if (oItem) { fnPick(oItem.getBindingContext().getObject()); oDlg.close(); }
			}
		}).addStyleClass("cfaGrid");
		oDlg = new Dialog({
			title: "Product", contentWidth: "72rem", contentHeight: "70%", resizable: true, draggable: true,
			subHeader: new OverflowToolbar({
				content: [
					new SearchField({ width: "16rem", layoutData: new OTLD({ priority: "NeverOverflow", shrinkable: true, minWidth: "10rem" }), placeholder: "Product number or description", value: "{/search}",
						search: load, liveChange: function (e) { oModel.setProperty("/search", e.getParameter("newValue")); later(); } }),
					new Label({ text: "Plant", showColon: true, layoutData: new OTLD({ priority: "NeverOverflow" }) }).addStyleClass("sapUiSmallMarginBegin"),
					new Input({ width: "6rem", value: "{/plant}", placeholder: "All", maxLength: 4, change: load, layoutData: new OTLD({ priority: "NeverOverflow" }) }),
					new Label({ text: "Consumable Indicator", showColon: true, layoutData: new OTLD({ priority: "NeverOverflow" }) }).addStyleClass("sapUiSmallMarginBegin"),
					new SegmentedButton({
						selectedKey: "{/ind}", selectionChange: load, layoutData: new OTLD({ priority: "NeverOverflow" }),
						items: [new SegmentedButtonItem({ key: "A", text: "All" }), new SegmentedButtonItem({ key: "C", text: "Consumable" }),
							new SegmentedButtonItem({ key: "I", text: "Inventory" })]
					}),
					new ToolbarSpacer(),
					new Text({ text: "{/info}" })
				]
			}),
			content: [oTable],
			endButton: new Button({ text: "Cancel", press: function () { oDlg.close(); } }),
			afterClose: function () { oDlg.destroy(); }
		});
		oDlg.setModel(oModel);
		oView.addDependent(oDlg);
		oDlg.open();
		load();
	}

	return {
		has: function (sField) { return !!CFG[sField]; },

		/* F4: a searchable list; fnPick(row) gets the chosen row */
		open: function (oView, sField, mCtx, fnPick) {
			if (sField === "Product") { openProduct(oView, mCtx, fnPick); return; }
			var oCfg = cfg(sField);
			var oModel = new JSONModel({ rows: [] });
			var iSeq = 0;
			function load(sSearch) {
				var iMine = ++iSeq;
				oDlg.setBusy(true);
				read(oCfg, mCtx, sSearch, 200).then(function (a) {
					if (iMine !== iSeq) { return; }
					oModel.setProperty("/rows", a);
				}).catch(function (e) { oModel.setProperty("/rows", []); sap.m.MessageToast.show(e.message); })
					.finally(function () { if (iMine === iSeq) { oDlg.setBusy(false); } });
			}
			var oDlg = new TableSelectDialog({
				title: oCfg.title + (oCfg.hint && oCfg.hint(mCtx) ? " - " + oCfg.hint(mCtx) : ""),
				contentWidth: oCfg.cols.length > 4 ? "64rem" : "40rem",
				growing: true, growingThreshold: 50,
				noDataText: "Nothing found - try another search",
				searchPlaceholder: "Search " + oCfg.title.toLowerCase(),
				columns: oCfg.cols.map(function (c) { return new Column({ header: new Text({ text: c[1] }) }); }),
				items: {
					path: "/rows",
					template: new ColumnListItem({
						cells: oCfg.cols.map(function (c) {
							return new Text({
								text: c[2] ? { parts: [{ path: c[0] }, { path: "" }], formatter: function (v, r) { return c[2](v, r || {}); } }
									: "{" + c[0] + "}"
							});
						})
					})
				},
				search: function (e) { load(e.getParameter("value")); },
				liveChange: function (e) {
					clearTimeout(oDlg._t);
					var s = e.getParameter("value");
					oDlg._t = setTimeout(function () { load(s); }, 350);
				},
				confirm: function (e) {
					var oItem = e.getParameter("selectedItem");
					if (oItem) { fnPick(oItem.getBindingContext().getObject()); }
				},
				afterClose: function () { oDlg.destroy(); }
			});
			oDlg.setModel(oModel);
			oView.addDependent(oDlg);
			oDlg.open((mCtx && mCtx.value) || "");
			load((mCtx && mCtx.value) || "");
		},

		/* type-ahead: fills the input's suggestion list from SAP as the user types */
		suggest: function (oInput, sField, mCtx, sValue) {
			var oCfg = cfg(sField);
			if (!oCfg || !sValue) { return; }
			var iMine = (oInput._cfaSeq = (oInput._cfaSeq || 0) + 1);
			read(oCfg, mCtx, sValue, 15).then(function (a) {
				if (iMine !== oInput._cfaSeq) { return; }
				oInput.destroySuggestionItems();
				a.forEach(function (r) {
					oInput.addSuggestionItem(new ListItem({ key: r[oCfg.key], text: r[oCfg.key], additionalText: oCfg.text(r) || "" }));
				});
			}).catch(function () { /* suggestions are a convenience - stay quiet on errors */ });
		},

		/* product details for the lines: description, unit and consumable flag at the receiving plant */
		products: function (aPairs) {
			var aUniq = [], mSeen = {};
			aPairs.forEach(function (p) {
				var k = p.Product + "|" + p.Plant;
				if (p.Product && p.Plant && !mSeen[k]) { mSeen[k] = 1; aUniq.push(p); }
			});
			var aChunks = [], i;
			for (i = 0; i < aUniq.length; i += 20) { aChunks.push(aUniq.slice(i, i + 20)); }
			return Promise.all(aChunks.map(function (a) {
				var sF = a.map(function (p) { return "(Product eq " + q(p.Product) + " and Plant eq " + q(p.Plant) + ")"; }).join(" or ");
				return Api.vh("ProductVH", { filter: sF, top: 100 });
			})).then(function (r) {
				var m = {};
				[].concat.apply([], r).forEach(function (x) { m[x.Product + "|" + x.Plant] = x; });
				return m;
			});
		}
	};
});
