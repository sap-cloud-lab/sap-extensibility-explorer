sap.ui.define(["sap/ui/thirdparty/jszip"], function (JSZip) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;")
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "");
  }
  function col(i) { var s = ""; i++; while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - m) / 26); } return s; }
  function colIdx(ref) { var m = /^([A-Z]+)/.exec(ref)[1], n = 0; for (var i = 0; i < m.length; i++) { n = n * 26 + (m.charCodeAt(i) - 64); } return n - 1; }

  // styles: 0 normal, 1 title, 2 group, 3 header (navy), 4 technical (grey small), 5 text cell (@), 6 info header, 7 required header
  var STYLES = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' +
    '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
    '<fonts count="5"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="14"/><color rgb="FF1F3864"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><i/><sz val="9"/><color rgb="FF808080"/><name val="Calibri"/></font>' +
    '<font><b/><sz val="10"/><color rgb="FF1F3864"/><name val="Calibri"/></font></fonts>' +
    '<fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FF1F3864"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFD9E2F3"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFF2F2F2"/></patternFill></fill>' +
    '<fill><patternFill patternType="solid"><fgColor rgb="FFC00000"/></patternFill></fill></fills>' +
    '<borders count="2"><border/><border><left style="thin"><color rgb="FFBFBFBF"/></left><right style="thin"><color rgb="FFBFBFBF"/></right>' +
    '<top style="thin"><color rgb="FFBFBFBF"/></top><bottom style="thin"><color rgb="FFBFBFBF"/></bottom></border></borders>' +
    '<cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="8">' +
    '<xf/>' +
    '<xf fontId="1" applyFont="1"/>' +
    '<xf fontId="4" fillId="3" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
    '<xf fontId="2" fillId="2" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>' +
    '<xf fontId="3" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1"/>' +
    '<xf numFmtId="49" borderId="1" applyNumberFormat="1" applyBorder="1"/>' +
    '<xf fontId="3" fillId="4" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>' +
    '<xf fontId="2" fillId="5" borderId="1" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment wrapText="1" vertical="center"/></xf>' +
    '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';

  // rows: [[{v, s, n:bool number}]]
  function sheetXml(rows, widths, freezeRow) {
    var x = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">';
    if (freezeRow) {
      x += '<sheetViews><sheetView workbookViewId="0"><pane ySplit="' + freezeRow + '" xSplit="3" topLeftCell="D' + (freezeRow + 1) +
        '" activePane="bottomRight" state="frozen"/></sheetView></sheetViews>';
    }
    x += '<cols>' + widths.map(function (w, i) { return '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; }).join("") + '</cols><sheetData>';
    rows.forEach(function (r, ri) {
      x += '<row r="' + (ri + 1) + '"' + (ri === 2 ? ' ht="32" customHeight="1"' : '') + '>';
      r.forEach(function (c, ci) {
        if (!c) { return; }
        var ref = col(ci) + (ri + 1), s = c.s ? ' s="' + c.s + '"' : '';
        if (c.v === null || c.v === undefined || c.v === "") { if (c.s) { x += '<c r="' + ref + '"' + s + '/>'; } return; }
        if (c.n && !isNaN(Number(c.v))) { x += '<c r="' + ref + '"' + s + '><v>' + Number(c.v) + '</v></c>'; }
        else { x += '<c r="' + ref + '"' + s + ' t="inlineStr"><is><t xml:space="preserve">' + esc(c.v) + '</t></is></c>'; }
      });
      x += '</row>';
    });
    return x + '</sheetData></worksheet>';
  }

  function build(sheetName, rows, widths, freezeRow) {
    var z = new JSZip();
    z.file("[Content_Types].xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
    z.file("_rels/.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>');
    z.file("xl/workbook.xml", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" ' +
      'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="' + esc(sheetName) + '" sheetId="1" r:id="rId1"/></sheets></workbook>');
    z.file("xl/_rels/workbook.xml.rels", '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
      '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>' +
      '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>');
    z.file("xl/styles.xml", STYLES);
    z.file("xl/worksheets/sheet1.xml", sheetXml(rows, widths, freezeRow));
    return z.generate({ type: "blob", mimeType: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", compression: "DEFLATE" });
  }

  function save(blob, name) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  // read first sheet -> array of arrays (strings / numbers)
  function read(arrayBuffer) {
    var z = new JSZip(arrayBuffer), dp = new DOMParser();
    var ss = [];
    var sst = z.file("xl/sharedStrings.xml");
    if (sst) {
      var d = dp.parseFromString(sst.asText(), "application/xml");
      Array.prototype.forEach.call(d.getElementsByTagName("si"), function (si) {
        ss.push(Array.prototype.map.call(si.getElementsByTagName("t"), function (t) { return t.textContent; }).join(""));
      });
    }
    var wb = dp.parseFromString(z.file("xl/workbook.xml").asText(), "application/xml");
    var first = wb.getElementsByTagName("sheet")[0], rid = first.getAttribute("r:id") || first.getAttributeNS("http://schemas.openxmlformats.org/officeDocument/2006/relationships", "id");
    var rels = dp.parseFromString(z.file("xl/_rels/workbook.xml.rels").asText(), "application/xml"), target = "worksheets/sheet1.xml";
    Array.prototype.forEach.call(rels.getElementsByTagName("Relationship"), function (r) { if (r.getAttribute("Id") === rid) { target = r.getAttribute("Target"); } });
    target = target.replace(/^\/?xl\//, "").replace(/^\//, "");
    var sx = dp.parseFromString(z.file("xl/" + target).asText(), "application/xml"), out = [];
    Array.prototype.forEach.call(sx.getElementsByTagName("row"), function (row) {
      var ri = parseInt(row.getAttribute("r"), 10) - 1, arr = [];
      Array.prototype.forEach.call(row.getElementsByTagName("c"), function (c) {
        var ci = colIdx(c.getAttribute("r")), t = c.getAttribute("t"), v = c.getElementsByTagName("v")[0], val = "";
        if (t === "s") { val = ss[parseInt(v.textContent, 10)]; }
        else if (t === "inlineStr") { val = Array.prototype.map.call(c.getElementsByTagName("t"), function (x) { return x.textContent; }).join(""); }
        else if (t === "b") { val = v && v.textContent === "1" ? "X" : ""; }
        else if (v) { val = t === "str" ? v.textContent : Number(v.textContent); }
        arr[ci] = val;
      });
      out[ri] = arr;
    });
    for (var i = 0; i < out.length; i++) { if (!out[i]) { out[i] = []; } }
    return out;
  }

  // CSV with quotes
  function readCsv(text) {
    var rows = [], row = [], cur = "", q = false;
    text = text.replace(/^﻿/, "");
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else { q = false; } } else { cur += ch; } }
      else if (ch === '"') { q = true; }
      else if (ch === ",") { row.push(cur); cur = ""; }
      else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") { i++; } row.push(cur); rows.push(row); row = []; cur = ""; }
      else { cur += ch; }
    }
    if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
    return rows;
  }

  return { build: build, save: save, read: read, readCsv: readCsv, col: col };
});
