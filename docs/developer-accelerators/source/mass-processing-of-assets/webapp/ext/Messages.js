sap.ui.define([
	"sap/m/Dialog",
	"sap/m/Button",
	"sap/m/ToggleButton",
	"sap/m/OverflowToolbar",
	"sap/m/ToolbarSpacer",
	"sap/m/Table",
	"sap/m/Column",
	"sap/m/ColumnListItem",
	"sap/m/Text",
	"sap/m/Title",
	"sap/ui/core/Icon",
	"sap/ui/model/json/JSONModel"
], function (Dialog, Button, ToggleButton, OverflowToolbar, ToolbarSpacer, Table, Column, ColumnListItem, Text, Title,
	Icon, JSONModel) {
	"use strict";

	// Same window as the STO Mass Upload app (ME21N "Messages" look): type icon, message text, message ID, type letter
	var ICON = {
		E: { src: "sap-icon://circle-task-2", color: "#e00000" },
		W: { src: "sap-icon://warning2", color: "#e76500" },
		S: { src: "sap-icon://stop", color: "#188918" },
		I: { src: "sap-icon://message-information", color: "#0064d9" }
	};

	// grey group lines ("Item 10", "Item 10 Acct Assgt 1") as in ME21N; added once to the page
	if (!document.getElementById("cfaMsgStyle")) {
		var oStyle = document.createElement("style");
		oStyle.id = "cfaMsgStyle";
		oStyle.textContent = ".cfaMsgTable tr:has([data-grp='yes']) td{background:#eff1f2;font-weight:600}" +
			".cfaMsgTable tr:has([data-grp='sto']) td{background:#dfe3e6;font-weight:700}";
		document.head.appendChild(oStyle);
	}

	function groupLabel(m) { return m.FieldLabel ? "Field: " + m.FieldLabel : ""; }

	/* Build the rows: optional STO title row, header messages, then one grey group line per item / schedule line / account assignment */
	function buildRows(aStos, mFilter) {
		var aRows = [];
		aStos.forEach(function (sto) {
			var aMsgs = sto.messages.filter(function (m) { return mFilter[m.Severity === "I" ? "S" : m.Severity] !== false; })
				.slice().sort(function (a, b) {
					var r = { E: 0, W: 1, S: 2, I: 3 };
					return (r[a.Severity] - r[b.Severity]) || ((a.SortNo || 0) - (b.SortNo || 0));
				});
			if (aStos.length > 1) {
				aRows.push({ group: true, sto: true, text: sto.title });
			}
			var sLast = null;
			aMsgs.forEach(function (m) {
				var sGroup = groupLabel(m);
				if (sGroup && sGroup !== sLast) { aRows.push({ group: true, text: sGroup }); }
				sLast = sGroup;
				aRows.push({
					group: false, text: m.MessageText, type: m.Severity === "I" ? "S" : m.Severity,
					icon: (ICON[m.Severity] || ICON.I).src, color: (ICON[m.Severity] || ICON.I).color,
					tech: m.MessageId && m.MessageId !== "ZAMP" ? m.MessageId : (m.Source === "S" ? "SAP" : "App check")
				});
			});
			if (!aMsgs.length && sto.fallback) {
				aRows.push({ group: false, text: sto.fallback, type: "", icon: ICON.I.src, color: ICON.I.color, tech: "" });
			}
		});
		return aRows;
	}

	function counts(aStos) {
		var c = { E: 0, W: 0, S: 0 };
		aStos.forEach(function (s) {
			s.messages.forEach(function (m) {
				var t = m.Severity === "I" ? "S" : m.Severity;
				if (c[t] !== undefined) { c[t] += 1; }
			});
		});
		return c;
	}

	return {
		counts: counts,

		/* "2 errors, 1 warning" for a set of messages */
		summary: function (aMsgs) {
			var c = counts([{ messages: aMsgs }]), a = [];
			if (c.E) { a.push(c.E + (c.E === 1 ? " error" : " errors")); }
			if (c.W) { a.push(c.W + (c.W === 1 ? " warning" : " warnings")); }
			if (!a.length && c.S) { a.push(c.S + (c.S === 1 ? " message" : " messages")); }
			return a.join(", ");
		},

		/* aStos: [{ title, messages: [UploadMessage rows], fallback }] */
		open: function (oView, sTitle, aStos) {
			var mFilter = { E: true, W: true, S: true };
			var c = counts(aStos);
			var oModel = new JSONModel({ rows: buildRows(aStos, mFilter) });

			function refilter() { oModel.setProperty("/rows", buildRows(aStos, mFilter)); }
			function toggle(sType, sIcon, sColor) {
				var oBtn = new ToggleButton({
					icon: sIcon, text: String(c[sType]), pressed: true,
					tooltip: { E: "Errors", W: "Warnings", S: "Other messages" }[sType],
					press: function (e) { mFilter[sType] = e.getParameter("pressed"); refilter(); }
				});
				oBtn.addEventDelegate({ onAfterRendering: function () {
					var el = oBtn.getDomRef("img") || (oBtn.getDomRef() && oBtn.getDomRef().querySelector(".sapUiIcon"));
					if (el) { el.style.color = sColor; }
				} });
				return oBtn;
			}

			var oTable = new Table({
				sticky: ["ColumnHeaders"],
				columns: [
					new Column({ width: "4rem", hAlign: "Center", header: new Text({ text: "Type" }) }),
					new Column({ header: new Text({ text: "Message Text" }) }),
					new Column({ width: "8rem", header: new Text({ text: "Message ID" }), minScreenWidth: "Tablet", demandPopin: false }),
					new Column({ width: "3rem", hAlign: "Center", header: new Text({ text: "T." }) })
				],
				items: {
					path: "/rows",
					template: new ColumnListItem({
						type: "Inactive",
						cells: [
							new Icon({ src: "{icon}", color: "{color}", visible: "{= !${group} }" }),
							new Text({ text: "{text}", wrapping: true }).addCustomData(new sap.ui.core.CustomData({ key: "grp", value: "{= ${group} ? (${sto} ? 'sto' : 'yes') : 'no' }", writeToDom: true })),
							new Text({ text: "{tech}" }),
							new Text({ text: "{type}" })
						]
					})
				}
			}).addStyleClass("cfaMsgTable");

			var oDlg = new Dialog({
				title: sTitle || "Messages",
				contentWidth: "60rem", contentHeight: "34rem", resizable: true, draggable: true,
				subHeader: new OverflowToolbar({
					content: [toggle("E", ICON.E.src, ICON.E.color), toggle("W", ICON.W.src, ICON.W.color),
						toggle("S", ICON.S.src, ICON.S.color), new ToolbarSpacer()]
				}),
				content: [oTable],
				endButton: new Button({ text: "Close", press: function () { oDlg.close(); } }),
				afterClose: function () { oDlg.destroy(); }
			});
			oDlg.setModel(oModel);
			oView.addDependent(oDlg);
			oDlg.open();
			return oDlg;
		}
	};
});
