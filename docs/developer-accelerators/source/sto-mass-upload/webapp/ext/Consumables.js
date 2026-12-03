sap.ui.define([
	"sap/ui/model/json/JSONModel",
	"sap/m/Dialog",
	"sap/m/Button",
	"sap/m/OverflowToolbar",
	"sap/m/ToolbarSpacer",
	"sap/m/SearchField",
	"sap/m/SegmentedButton",
	"sap/m/SegmentedButtonItem",
	"sap/m/Text",
	"sap/m/ObjectStatus",
	"sap/m/MessageStrip",
	"sap/m/VBox",
	"sap/m/FlexItemData",
	"sap/m/library",
	"sap/ui/table/Table",
	"sap/ui/table/Column",
	"cfa/ihs/stoupl/ext/Api"
], function (JSONModel, Dialog, Button, OverflowToolbar, ToolbarSpacer, SearchField, SegmentedButton, SegmentedButtonItem,
	Text, ObjectStatus, MessageStrip, VBox, FlexItemData, mLib, Table, Column, Api) {
	"use strict";

	/* Consumable Materials: materials down the side, plants across the top, each cell says whether the
	   material is a consumable or inventory at that plant (blank = not set up at that plant).
	   Read live from the product master through the service's product search help. */

	var REPORT = "#AnalyticQuery-analyze?bsa_query=2CYY1_Q_MATMAS_PLANT";

	function q(v) { return "'" + String(v || "").replace(/'/g, "''") + "'"; }

	function pivot(aRows, mPlantNames) {
		var mPlants = {}, mMat = {};
		aRows.forEach(function (r) {
			mPlants[r.Plant] = 1;
			var m = mMat[r.Product] = mMat[r.Product] || { Product: r.Product, Description: r.ProductDescription, Unit: r.BaseUnit, cons: [] };
			m["p" + r.Plant] = r.ConsumableIndicator ? "C" : "I";
			if (r.ConsumableIndicator) { m.cons.push(r.Plant); }
		});
		var aPlants = Object.keys(mPlants).sort();
		var aMat = Object.keys(mMat).sort().map(function (k) {
			var m = mMat[k];
			m.consText = m.cons.sort().join(", ");
			m.consCount = m.cons.length;
			return m;
		});
		return { plants: aPlants.map(function (p) { return { Plant: p, Name: mPlantNames[p] || "" }; }), rows: aMat };
	}

	return {
		open: function (oView) {
			var oModel = new JSONModel({ rows: [], plants: [], scope: "C", search: "", info: "", infoType: "Information" });
			var mPlantNames = {};
			var oTable = new Table({
				selectionMode: "None", visibleRowCountMode: "Auto", minAutoRowCount: 5, fixedColumnCount: 2,
				layoutData: new FlexItemData({ growFactor: 1, baseSize: "0%", minHeight: "0" }),
				enableColumnReordering: false, rows: "{/rows}",
				noData: new Text({ text: "No materials - change the search or choose All materials." }).addStyleClass("sapUiSmallMargin")
			});
			function build() {
				oTable.destroyColumns();
				oTable.addColumn(new Column({ width: "9rem", label: new Text({ text: "Material" }), template: new Text({ text: "{Product}", wrapping: false }),
					sortProperty: "Product", filterProperty: "Product" }));
				oTable.addColumn(new Column({ width: "18rem", label: new Text({ text: "Description" }),
					template: new Text({ text: "{Description}", wrapping: false }), sortProperty: "Description", filterProperty: "Description" }));
				oModel.getProperty("/plants").forEach(function (p) {
					oTable.addColumn(new Column({
						width: "7.5rem", hAlign: "Center",
						label: new Text({ text: p.Plant + (p.Name ? "\n" + p.Name : ""), tooltip: p.Plant + " " + p.Name, maxLines: 2 }),
						template: new ObjectStatus({
							text: { path: "p" + p.Plant, formatter: function (v) { return v === "C" ? "Consumable" : v === "I" ? "Inventory" : ""; } },
							state: { path: "p" + p.Plant, formatter: function (v) { return v === "C" ? "Success" : "None"; } },
							icon: { path: "p" + p.Plant, formatter: function (v) { return v === "C" ? "sap-icon://accept" : ""; } }
						}),
						sortProperty: "p" + p.Plant, filterProperty: "p" + p.Plant
					}));
				});
			}
			function load() {
				var sScope = oModel.getProperty("/scope"), sSearch = oModel.getProperty("/search");
				if (sScope === "A" && String(sSearch || "").trim().length < 2) {
					oModel.setProperty("/rows", []); oModel.setProperty("/plants", []); build();
					oModel.setProperty("/infoType", "Information");
					oModel.setProperty("/info", "All materials: type at least 2 characters of a material number or description, then press Enter.");
					return;
				}
				oDlg.setBusy(true);
				var p = sScope === "C"
					? Api.vh("ProductVH", { filter: "ConsumableIndicator eq true", search: sSearch, top: 5000, select: "Product" })
						.then(function (a) {
							var aProd = Array.from(new Set(a.map(function (r) { return r.Product; }))), aCh = [], i;
							for (i = 0; i < aProd.length; i += 40) { aCh.push(aProd.slice(i, i + 40)); }
							return Promise.all(aCh.map(function (c) {
								return Api.vh("ProductVH", { filter: c.map(function (x) { return "Product eq " + q(x); }).join(" or "), top: 5000 });
							})).then(function (r) { return [].concat.apply([], r); });
						})
					: Api.vh("ProductVH", { search: sSearch, top: 5000 });
				p.then(function (aRows) {
					var o = pivot(aRows, mPlantNames);
					oModel.setProperty("/plants", o.plants);
					oModel.setProperty("/rows", o.rows);
					build();
					oModel.setProperty("/infoType", aRows.length >= 5000 ? "Warning" : "Information");
					oModel.setProperty("/info", o.rows.length + " material(s) across " + o.plants.length + " plant(s)." +
						(aRows.length >= 5000 ? " Only the first 5,000 entries are shown - narrow the search." : "") +
						" Blank = the material is not set up at that plant.");
				}).catch(function (e) {
					oModel.setProperty("/infoType", "Error"); oModel.setProperty("/info", e.message);
				}).finally(function () { oDlg.setBusy(false); });
			}
			var oDlg = new Dialog({
				title: "Consumable Materials by Plant",
				contentWidth: "96%", contentHeight: "80%", resizable: true, draggable: true,
				subHeader: new OverflowToolbar({
					content: [
						new SegmentedButton({
							selectedKey: "{/scope}",
							items: [new SegmentedButtonItem({ key: "C", text: "Consumables only" }), new SegmentedButtonItem({ key: "A", text: "All materials" })],
							selectionChange: function () { load(); }
						}),
						new SearchField({ width: "22rem", placeholder: "Material number or description", value: "{/search}", search: function () { load(); } }),
						new ToolbarSpacer(),
						new Button({ text: "Open full report", icon: "sap-icon://business-objects-experience", type: "Transparent",
							tooltip: "Material Master - Plant View (all plant, MRP and accounting fields)",
							press: function () { mLib.URLHelper.redirect(REPORT, true); } })
					]
				}),
				verticalScrolling: false, horizontalScrolling: false,
				content: [
					new VBox({
						height: "100%", fitContainer: true, renderType: "Bare",
						items: [
							new MessageStrip({ text: "{/info}", type: "{/infoType}", showIcon: true, visible: "{= !!${/info} }",
								layoutData: new FlexItemData({ shrinkFactor: 0 }) }).addStyleClass("sapUiTinyMargin"),
							oTable
						]
					})
				],
				endButton: new Button({ text: "Close", press: function () { oDlg.close(); } }),
				afterClose: function () { oDlg.destroy(); }
			});
			oDlg.setModel(oModel);
			oView.addDependent(oDlg);
			oDlg.open();
			Api.vh("PlantVH", { top: 500 }).then(function (a) {
				a.forEach(function (p) { mPlantNames[p.Plant] = String(p.PlantName || "").trim(); });
			}).catch(function () {}).finally(load);
		}
	};
});
