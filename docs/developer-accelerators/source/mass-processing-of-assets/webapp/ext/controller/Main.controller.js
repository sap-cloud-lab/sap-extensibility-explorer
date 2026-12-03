sap.ui.define([
  "sap/ui/core/mvc/Controller", "sap/ui/model/json/JSONModel", "sap/m/MessageToast", "sap/m/MessageBox",
  "sap/m/VBox", "sap/m/Title", "sap/m/CheckBox", "sap/m/Dialog", "sap/m/Button", "sap/m/Label", "sap/m/Input", "sap/m/Text",
  "sap/m/List", "sap/m/StandardListItem", "sap/m/Popover", "sap/m/BusyDialog", "sap/ui/layout/form/SimpleForm", "sap/m/ObjectStatus",
  "massupload/assets/ext/Fields", "massupload/assets/ext/Xlsx", "massupload/assets/ext/Api",
  "sap/m/ProgressIndicator", "sap/m/Link", "sap/ui/table/Column", "sap/m/DatePicker", "massupload/assets/ext/Messages"
], function (Controller, JSONModel, MessageToast, MessageBox, VBox, Title, CheckBox, Dialog, Button, Label, Input, Text,
  List, StandardListItem, Popover, BusyDialog, SimpleForm, ObjectStatus, Fields, Xlsx, Api, ProgressIndicator, Link, UiColumn, DatePicker, Messages) {
  "use strict";

  var NL = "\n";
  var KEY = { CHANGE: "change", CREATE: "create", RETIRE: "retire", REVAL: "revalue" };
  var PROC = { change: "CHANGE", create: "CREATE", retire: "RETIRE", revalue: "REVAL" };
  var BATCH = 50, WORKERS = 4, SEC_PER_LINE = 5.8; // Dev 100, 2 Dec 2026: 50 lines in 73 s // timed in Dev 100 - see the change log

  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function iso(d) { return d ? d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate()) : ""; }
  function dmy(s) { // yyyy-mm-dd -> dd/mm/yyyy
    if (!s) { return ""; }
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s));
    return m ? m[3] + "/" + m[2] + "/" + m[1] : String(s);
  }
  function strip(v) { v = String(v == null ? "" : v).trim(); return /^\d+$/.test(v) ? v.replace(/^0+(?=\d)/, "") : v; }
  var CSV_MSG = "Only the app's own Excel template can be uploaded. Use Download Template or Download Asset Data, fill it in and upload it as .xlsx. Plain CSV files are not accepted.";
  var VH_TITLE = { BUKRS: "Company Code", ANLKL: "Asset Class", ANLN1: "Asset", KOSTL: "Cost Center", PRCTR: "Profit Center", WERKS: "Plant", STORT: "Location", FKBER: "Functional Area" };
  // file columns that get F4 in the line editor
  var FIELD_VH = { CompanyCode: "BUKRS", MasterFixedAsset: "ANLN1", AssetClass: "ANLKL", CostCenter: "KOSTL", ProfitCenter: "PRCTR",
    Plant: "WERKS", AssetLocation: "STORT", FunctionalArea: "FKBER" };
  var VH_CODE2 = { ANLN1: "Company Code", KOSTL: "Company Code", STORT: "Plant" };
  function uniq(msgs) { // SAP can return the same message twice for one line - show it once
    var seen = {};
    return (msgs || []).filter(function (m) { var k = m.Severity + "|" + m.MessageId + "|" + m.MessageText; if (seen[k]) { return false; } seen[k] = true; return true; });
  }
  function list(s) { return String(s || "").split(/[\s,;]+/).map(function (x) { return x.trim(); }).filter(Boolean); }
  function parseKv(s) {
    var o = {};
    String(s || "").split(/\r?\n/).forEach(function (row) {
      var i = row.indexOf("="); if (i > 0) { o[row.slice(0, i)] = row.slice(i + 1); }
    });
    return o;
  }
  function kvString(o, order) {
    var keys = order || Object.keys(o);
    return keys.filter(function (k) { return o[k] !== undefined && o[k] !== ""; }).map(function (k) { return k + "=" + o[k]; }).join(NL);
  }
  // value normalisation for upload
  function normDate(v) {
    if (v === undefined || v === null || v === "") { return ""; }
    if (typeof v === "number") { // Excel serial
      var d = new Date(Math.round((v - 25569) * 86400 * 1000));
      return d.getUTCFullYear() + "-" + pad2(d.getUTCMonth() + 1) + "-" + pad2(d.getUTCDate());
    }
    var s = String(v).trim(), m;
    if ((m = /^(\d{4})-(\d{1,2})-(\d{1,2})/.exec(s))) { return m[1] + "-" + pad2(+m[2]) + "-" + pad2(+m[3]); }
    if ((m = /^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/.exec(s))) { return m[3] + "-" + pad2(+m[2]) + "-" + pad2(+m[1]); }
    if ((m = /^(\d{4})(\d{2})(\d{2})$/.exec(s))) { return m[1] + "-" + m[2] + "-" + m[3]; }
    return s; // left as is: the check flags it
  }
  function normNum(v) {
    if (v === undefined || v === null || v === "") { return ""; }
    if (typeof v === "number") { return String(Math.round(v * 1e6) / 1e6); }
    var s = String(v).replace(/[\s"']/g, "").replace(/,/g, ""), neg = false;
    if (/^\(.*\)$/.test(s)) { neg = true; s = s.slice(1, -1); }
    if (/-$/.test(s)) { neg = true; s = s.slice(0, -1); }
    s = s.replace(/^\$/, "");
    if (s !== "" && !isNaN(Number(s))) { return (neg ? "-" : "") + s; }
    return String(v).trim();
  }
  function normBool(v) { var s = String(v || "").trim().toUpperCase(); return ["X", "Y", "YES", "TRUE", "1"].indexOf(s) >= 0 ? "X" : ""; }

  return Controller.extend("massupload.assets.ext.controller.Main", {

    onInit: function () {
      // dates at midday so a user time zone in SAP that differs from the browser never shifts them by a day
      var today = new Date(); today.setHours(12, 0, 0, 0);
      var vf = new Date(today.getFullYear() + 1, 0, 1, 12); // next 1 January - no back-dating
      var m = new JSONModel({
        process: "", title: "", intro: "",
        f: { cc: "2000", cls: "", afrom: "", ato: "", alist: "", kostl: "", prctr: "", werks: "", loc: "", fkber: "", capFrom: null, capTo: null, keyDate: new Date(today.getTime()), retired: false, validFrom: vf, mismatch: false },
        today: today, estimate: "", fileView: [], fileFilter: "all", fcnt: { all: 0, error: 0, ready: 0, dirty: 0, locked: 0 },
        fields: [], selCount: 0, fieldCount: 0, countText: "", runs: [], run: null, lines: [], linesView: [], lineFilter: "all",
        cnt: { all: 0, ready: 0, error: 0, posted: 0 }, fileName: "", postText: "", hub: { tiles: [], recent: [] },
        go: { done: false, count: 0, rows: [], note: "" }
      });
      m.setSizeLimit(100000);
      this.getView().setModel(m, "ui");
      this._m = m;
      this._entry = this.getOwnerComponent().getEntry(); // the scenario the launchpad tile asked for, or null for the start screen
      var router = this.getOwnerComponent().getRouter();
      router.getRoute("hub").attachPatternMatched(this._onHubRoute, this);
      router.getRoute("scenario").attachPatternMatched(this._onScenarioRoute, this);
      router.getRoute("download").attachPatternMatched(this._onDownloadRoute, this);
      router.getRoute("file").attachPatternMatched(this._onFileRoute, this);
      router.initialize(); // after the handlers are attached - the root view loads asynchronously
    },

    // ================================================================ navigation
    _router: function () { return this.getOwnerComponent().getRouter(); },
    _setProcess: function (proc) {
      if (this._proc === proc) { return false; }
      var def = Fields.P[proc];
      this._proc = proc; this._def = def; this._map = Fields.byKey(proc);
      this._m.setProperty("/process", proc);
      this._m.setProperty("/title", def.title);
      this._m.setProperty("/intro", def.intro);
      this._m.setProperty("/postText", proc === "CHANGE" ? "Change in SAP" : proc === "CREATE" ? "Create in SAP" : "Post to SAP");
      this._m.setProperty("/run", null); this._m.setProperty("/lines", []); this._m.setProperty("/runs", []);
      this._m.setProperty("/countText", "");
      this._m.setProperty("/go", { done: false, count: 0, rows: [], note: "" });
      this._loadFieldPrefs();
      this._buildFieldGroups();
      return true;
    },
    _onHubRoute: function () {
      if (this._entry) { // came from a scenario tile on the launchpad - go straight to it
        var e = this._entry; this._entry = null;
        this._router().navTo("scenario", { p: KEY[e] }, true);
        return;
      }
      this.byId("nav").to(this.byId("pHub"));
      this.loadHub();
    },
    _onScenarioRoute: function (e) {
      this._entry = null;
      var proc = PROC[e.getParameter("arguments").p] || "CHANGE";
      this._setProcess(proc);
      this.byId("nav").to(this.byId("pMain"));
      this.loadRuns();
    },
    _onDownloadRoute: function (e) {
      this._entry = null;
      this._setProcess(PROC[e.getParameter("arguments").p] || "CHANGE");
      this.byId("nav").to(this.byId("pDownload"));
    },
    onToHub: function () { this._router().navTo("hub"); },
    onToScenario: function () { this._router().navTo("scenario", { p: KEY[this._proc] }); },
    onTile: function (e) { this._router().navTo("scenario", { p: KEY[e.getSource().getBindingContext("ui").getObject().proc] }); },
    onHubRun: function (e) {
      var o = e.getSource().getBindingContext("ui").getObject();
      this._router().navTo("file", { p: KEY[o.Process], run: o.RunUuid });
    },
    onRunPress: function (e) {
      var o = e.getSource().getBindingContext("ui").getObject();
      this._router().navTo("file", { p: KEY[this._proc], run: o.RunUuid });
    },
    loadHub: async function () {
      var page = this.byId("pHub");
      page.setBusy(true);
      try {
        var runs = await Api.svc.allRuns(), tiles = [];
        ["CHANGE", "CREATE", "RETIRE", "REVAL"].forEach(function (proc) {
          var mine = runs.filter(function (r) { return r.Process === proc; });
          var t = { uploads: mine.length, posted: 0, ready: 0, errors: 0, waiting: 0, last: null };
          mine.forEach(function (r) {
            t.posted += r.PostedLines || 0;
            t.ready += (r.OkLines || 0) + (r.WarningLines || 0);
            t.errors += (r.ErrorLines || 0) + (r.FailedLines || 0);
            t.waiting += Math.max(0, (r.TotalLines || 0) - (r.PostedLines || 0));
            if (!t.last || r.CreatedAt > t.last) { t.last = r.CreatedAt; }
          });
          var last = t.last ? new Date(t.last) : null, today = new Date();
          var lastTxt = !last ? "no uploads yet" : "last " + (last.toDateString() === today.toDateString() ?
            last.toLocaleTimeString("en-AU", { hour: "numeric", minute: "2-digit" }) : last.toLocaleDateString("en-AU", { day: "numeric", month: "short" }));
          tiles.push({
            proc: proc, title: { CHANGE: "Mass Change", CREATE: "Mass Create", RETIRE: "Mass Retirement", REVAL: "Mass Revaluation" }[proc],
            sub: "Lines waiting to post", waiting: String(t.waiting),
            unit: t.errors ? "lines · " + t.errors + (t.errors === 1 ? " error" : " errors") : t.ready ? "lines ready" : "lines",
            color: t.errors ? "Error" : t.waiting ? "Critical" : "Good",
            footer: t.uploads + (t.uploads === 1 ? " upload · " : " uploads · ") + t.posted + (proc === "CREATE" ? " created · " : " posted · ") + lastTxt
          });
        });
        var name = { CHANGE: "Mass Change", CREATE: "Mass Create", RETIRE: "Mass Retirement", REVAL: "Mass Revaluation" };
        runs.forEach(function (r) { r.scenario = name[r.Process] || r.Process; });
        this._m.setProperty("/hub", { tiles: tiles, recent: runs });
      } catch (x) { MessageBox.error("Could not read the uploads: " + x.message); }
      finally { page.setBusy(false); }
    },

    // ================================================================ fields picker
    _prefKey: function () { return "massupload.assets.fields." + this._proc; },
    _loadFieldPrefs: function () {
      var saved = null;
      try { saved = JSON.parse(window.localStorage.getItem(this._prefKey()) || "null"); } catch (e) { saved = null; }
      var fields = this._def.fields.filter(function (x) { return !x.auto; }).map(function (x) {
        return { k: x.k, l: x.l, g: x.g, r: !!x.r, sel: x.r || (saved ? saved.indexOf(x.k) >= 0 : !!x.d) };
      });
      this._m.setProperty("/fields", fields);
      this._m.setProperty("/fieldCount", fields.length);
      this._countSel();
    },
    _countSel: function () {
      this._m.setProperty("/selCount", this._m.getProperty("/fields").filter(function (x) { return x.sel; }).length);
    },
    _buildFieldGroups: function () {
      var box = this.byId("fieldGroups"), that = this, fields = this._m.getProperty("/fields");
      box.destroyItems();
      var groups = [];
      fields.forEach(function (x, i) {
        var g = groups.filter(function (y) { return y.g === x.g; })[0];
        if (!g) { g = { g: x.g, items: [] }; groups.push(g); }
        g.items.push(i);
      });
      groups.forEach(function (g) {
        var v = new VBox({ width: "17rem" }).addStyleClass("sapUiSmallMarginEnd sapUiSmallMarginBottom");
        v.addItem(new Title({ text: Fields.G[g.g] || g.g, level: "H6", titleStyle: "H6", wrapping: true }));
        g.items.forEach(function (i) {
          v.addItem(new CheckBox({
            text: fields[i].l + (fields[i].r ? " *" : ""), selected: "{ui>/fields/" + i + "/sel}", editable: !fields[i].r,
            select: function () { that._countSel(); }
          }));
        });
        box.addItem(v);
      });
    },
    onFieldsDefault: function () {
      var def = this._def.fields;
      this._m.getProperty("/fields").forEach(function (x, i) {
        var d = def.filter(function (y) { return y.k === x.k; })[0];
        x.sel = x.r || !!(d && d.d);
      });
      this._m.refresh(true); this._countSel();
    },
    onFieldsAll: function () { this._m.getProperty("/fields").forEach(function (x) { x.sel = true; }); this._m.refresh(true); this._countSel(); },
    onFieldsNone: function () { this._m.getProperty("/fields").forEach(function (x) { x.sel = x.r; }); this._m.refresh(true); this._countSel(); },
    onFieldsSave: function () {
      var sel = this._m.getProperty("/fields").filter(function (x) { return x.sel; }).map(function (x) { return x.k; });
      try { window.localStorage.setItem(this._prefKey(), JSON.stringify(sel)); MessageToast.show("Saved - these columns are your default from now on"); }
      catch (e) { MessageToast.show("Could not save in this browser"); }
    },

    // template columns in order: chosen fields (+ valid-from columns when needed) + info columns
    _columns: function (withInfo) {
      var sel = {}, def = this._def, cols = [];
      this._m.getProperty("/fields").forEach(function (x) { if (x.sel) { sel[x.k] = true; } });
      var needA = def.fields.some(function (x) { return x.td === "A" && sel[x.k]; });
      var needD = def.fields.some(function (x) { return x.td === "D" && sel[x.k]; });
      def.fields.forEach(function (x) {
        if (x.auto === "A" ? needA : x.auto === "D" ? needD : sel[x.k]) { cols.push(x); }
      });
      if (withInfo) { cols = cols.concat(def.info); }
      return cols;
    },

    // ================================================================ download
    _filter: function () {
      var f = this._m.getProperty("/f"), parts = [];
      function inList(field, vals) {
        if (!vals.length) { return; }
        parts.push("(" + vals.map(function (v) { return field + " eq '" + v.replace(/'/g, "''") + "'"; }).join(" or ") + ")");
      }
      if (!f.cc) { throw new Error("Enter a company code"); }
      parts.push("CompanyCode eq '" + f.cc + "'");
      inList("AssetClass", list(f.cls).map(function (x) { return x.toUpperCase(); }));
      inList("MasterFixedAsset", list(f.alist));
      if (f.afrom) { parts.push("MasterFixedAsset ge '" + f.afrom + "'"); }
      if (f.ato) { parts.push("MasterFixedAsset le '" + f.ato + "'"); }
      inList("CostCenter", list(f.kostl));
      inList("ProfitCenter", list(f.prctr));
      inList("Plant", list(f.werks));
      inList("AssetLocation", list(f.loc));
      inList("FunctionalArea", list(f.fkber));
      if (f.capFrom) { parts.push("AssetCapitalizationDate ge " + iso(f.capFrom)); }
      if (f.capTo) { parts.push("AssetCapitalizationDate le " + iso(f.capTo)); }
      if (!f.retired) { parts.push("AssetIsRetired eq ''"); }
      if (f.mismatch && this._proc === "CHANGE") { parts.push("FunctionalAreaMismatch eq 'X'"); }
      return parts.join(" and ");
    },
    // ---------------------------------------------------------------- Go: list the matching assets on screen
    onGo: async function () {
      if (this._proc === "CREATE") { return; }
      var page = this.byId("pDownload"), f = this._m.getProperty("/f"), flt;
      try { flt = this._filter(); } catch (e) { MessageBox.error(e.message); return; }
      page.setBusy(true);
      try {
        var r = await Api.svc.assets(iso(f.keyDate || new Date()), flt,
          "CompanyCode,MasterFixedAsset,FixedAsset,FixedAssetDescription,AssetClass,CostCenter,ProfitCenter,Plant,AssetLocation,FunctionalArea,CostCenterFunctionalArea,FunctionalAreaMismatch", 1000, 0);
        var n = r["@odata.count"] || 0;
        this._m.setProperty("/go", { done: true, count: n.toLocaleString("en-AU"), rows: r.value,
          note: n > 1000 ? "Showing the first 1,000. Download Assets gets all " + n.toLocaleString("en-AU") + "." : "" });
        this._m.setProperty("/countText", n.toLocaleString("en-AU") + (n === 1 ? " asset matches" : " assets match"));
      } catch (e) { MessageBox.error(e.message); } finally { page.setBusy(false); }
    },
    // ---------------------------------------------------------------- F4 value help on the selection fields
    onVH: function (e) {
      var that = this, cfg = e.getSource().data("vh").split("|"), path = "/f/" + cfg[1], multi = cfg[2] === "n";
      this._openVH(cfg[0], multi, that._m.getProperty("/f/cc"), function (sel) {
        if (multi) {
          var cur = list(that._m.getProperty(path));
          sel.forEach(function (c) { if (cur.indexOf(c) < 0) { cur.push(c); } });
          that._m.setProperty(path, cur.join(", "));
        } else { that._m.setProperty(path, sel[0]); }
      });
    },
    _openVH: function (kind, multi, cc, onPick) {
      var that = this;
      var vm = new JSONModel({ rows: [] }); vm.setSizeLimit(5000);
      sap.ui.require(["sap/m/TableSelectDialog", "sap/m/Column", "sap/m/ColumnListItem"], function (TSD, MColumn, CLI) {
        var dlg, timer, seq = 0;
        var load = async function (q) {
          var my = ++seq; dlg.setBusy(true);
          try {
            var code2 = kind === "ANLN1" || kind === "KOSTL" ? (cc || "") : "";
            var r = await Api.svc.vh(kind, (q || "").trim(), code2, kind === "ANLN1" ? 300 : 2000);
            if (my !== seq) { return; }
            vm.setData({ rows: r.value.map(function (v) { return { code: strip(v.Code), code2: strip(v.Code2), name: v.Name }; }) });
            var n = r["@odata.count"] || 0;
            dlg.setTitle(VH_TITLE[kind] + " (" + n.toLocaleString("en-AU") + (n > r.value.length ? ", first " + r.value.length + " shown - type to search" : "") + ")");
          } catch (x) { MessageToast.show(x.message); } finally { if (my === seq) { dlg.setBusy(false); } }
        };
        var cols = [new MColumn({ header: new Text({ text: VH_TITLE[kind] }), width: "10rem" }), new MColumn({ header: new Text({ text: "Name" }) })];
        var cells = [new Text({ text: "{vh>code}" }), new Text({ text: "{vh>name}" })];
        if (VH_CODE2[kind]) { cols.push(new MColumn({ header: new Text({ text: VH_CODE2[kind] }), width: "8rem" })); cells.push(new Text({ text: "{vh>code2}" })); }
        dlg = new TSD({
          title: VH_TITLE[kind], multiSelect: multi, rememberSelections: false, contentWidth: "44rem", contentHeight: "70%",
          searchPlaceholder: "Search by code or name", columns: cols,
          items: { path: "vh>/rows", template: new CLI({ cells: cells }) },
          search: function (ev) { clearTimeout(timer); load(ev.getParameter("value")); },
          liveChange: function (ev) { var v = ev.getParameter("value"); clearTimeout(timer); timer = setTimeout(function () { load(v); }, 400); },
          confirm: function (ev) {
            var sel = (ev.getParameter("selectedContexts") || []).map(function (c) { return c.getObject().code; });
            if (sel.length) { onPick(sel); }
          },
          afterClose: function () { clearTimeout(timer); dlg.destroy(); }
        });
        dlg.setModel(vm, "vh");
        that.getView().addDependent(dlg);
        dlg.open(); load("");
      });
    },
    onCount: async function () {
      try {
        this.getView().setBusy(true);
        var f = this._m.getProperty("/f");
        var r = await Api.svc.assets(iso(f.keyDate || new Date()), this._filter(), "MasterFixedAsset", 1, 0);
        this._m.setProperty("/countText", r["@odata.count"] + " assets match");
      } catch (e) { MessageBox.error(e.message); } finally { this.getView().setBusy(false); }
    },
    _rowsFor: function (cols, data) {
      var proc = this._proc, vfrom = proc === "CHANGE" ? iso(this._m.getProperty("/f/validFrom")) : "";
      return data.map(function (a) {
        return cols.map(function (c) {
          var k = c.k.replace(/^~/, ""), v;
          if (proc === "CREATE" && (k === "MasterFixedAsset")) { v = ""; }
          else if (c.auto) { v = vfrom; }
          else if ((proc === "RETIRE" || proc === "REVAL") && c.g !== "key" && !/^~/.test(c.k)) { v = c.def || ""; }
          else { v = a[k]; }
          if (v === null || v === undefined) { v = ""; }
          if (c.t === "D" || /Date$/.test(k)) { v = dmy(v); }
          if (c.t === "B") { v = v === true ? "X" : v === false ? "" : v; }
          if (k === "AssetDepreciationArea" && v) { v = String(v); }
          return v;
        });
      });
    },
    _sheet: function (cols, rows, extraCols) {
      var def = this._def, map = this._map;
      var all = cols.concat(extraCols || []);
      var title = [{ v: def.title + " · " + new Date().toLocaleString("en-AU") + " · do not change row 4", s: 1 }];
      var r2 = all.map(function (c) { return { v: c.g === "key" ? "Asset" : (Fields.G[c.g] || c.g || ""), s: 2 }; });
      var r3 = all.map(function (c) { return { v: c.l + (c.r ? " *" : ""), s: /^~/.test(c.k) ? 6 : c.r ? 7 : 3 }; });
      var r4 = all.map(function (c) { return { v: c.k, s: 4 }; });
      var body = rows.map(function (r) {
        return r.map(function (v, i) {
          var c = all[i], isNum = c && c.t === "N";
          return { v: v, n: isNum && v !== "" && !isNaN(Number(v)), s: isNum ? 0 : 5 };
        });
      });
      var widths = all.map(function (c) { return Math.max(12, Math.min(40, (c.l || c.k).length + 4)); });
      void map;
      return Xlsx.build(def.title.replace(/[^A-Za-z ]/g, "").trim().slice(0, 30), [title, r2, r3, r4].concat(body), widths, 4);
    },
    _fileName: function (suffix) {
      var d = new Date();
      return this._def.title.replace(/\s*-\s*/g, " ").replace(/\s+/g, "_") + "_" + d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate()) +
        "_" + pad2(d.getHours()) + pad2(d.getMinutes()) + (suffix ? "_" + suffix : "") + ".xlsx";
    },
    onDownloadEmpty: function () {
      var cols = this._columns(false);
      var defRow = cols.map(function (c) { return c.def || ""; });
      Xlsx.save(this._sheet(cols, [defRow]), this._fileName("template"));
    },
    onDownloadData: async function () {
      var cols = this._columns(true), f = this._m.getProperty("/f"), filter;
      try { filter = this._filter(); } catch (e) { MessageBox.error(e.message); return; }
      var sel = {}; cols.forEach(function (c) { var k = c.k.replace(/^~/, ""); if (!c.auto) { sel[k] = true; } });
      ["CompanyCode", "MasterFixedAsset", "FixedAsset"].forEach(function (k) { sel[k] = true; });
      var dlFields = ["CompanyCode", "MasterFixedAsset", "FixedAsset", "AssetClass", "FixedAssetDescription", "AssetAdditionalDescription", "AssetSerialNumber",
        "BaseUnitSAPCode", "Inventory", "InventoryNote", "InventoryIsCounted", "LastInventoryDate", "FixedAssetOrderDate", "Supplier", "AssetManufacturerName",
        "AssetCountryOfOrigin", "AssetTypeName", "PartnerCompany", "InHouseProdnPercent", "AssetIsAcquiredUsed", "OriginalCompanyCode", "OriginalMasterFixedAsset",
        "OriginalFixedAsset", "OriginalFixedAssetValueDate", "OriginalAcquisitionFiscalYear", "OriginalAcquisitionAmount", "OriginalAcquisitionCurrency",
        "AssetLifecycleStatus", "CostCenter", "WBSElementExternalID", "ProfitCenter", "Segment", "Plant", "AssetLocation", "Room", "VehicleLicensePlateNumber",
        "TaxJurisdiction", "BusinessPlace", "Fund", "GrantID", "FunctionalArea", "AssetCapitalizationDate", "AssetDeactivationDate", "LastRevaluationDate",
        "AssetDepreciationArea", "DepreciationStartDate", "SpecialDeprStartDate", "AssetOpgReadinessDate", "DeprKeyChangeoverYear", "DeprKeyChangeoverPeriod",
        "DepreciationKey", "DepreciationProfile", "PlannedUsefulLifeInYears", "PlannedUsefulLifeInPeriods", "VariableDeprPercent", "AcqnProdnCostScrapPercent",
        "DeprCalcBaseValuePercent", "ShiftOperationFactor", "IsShutDown", "ScrapAmountInCoCodeCrcy", "FixedAssetUsageObject", "AssetRevaluationIndex",
        "CostCenterFunctionalArea", "FunctionalAreaMismatch"];
      if (this._proc === "CHANGE" && !f.validFrom) { MessageBox.error("Enter the Valid From date for the new values."); return; }
      if (this._proc === "CHANGE" && iso(f.validFrom) < iso(this._m.getProperty("/today"))) { MessageBox.error("Valid From cannot be in the past - no back-dating."); return; }
      var select = dlFields.filter(function (k) { return sel[k]; }).join(",");
      var bd = new BusyDialog({ text: "Reading assets…" }); bd.open();
      try {
        var data = [], skip = 0, total = null, kd = iso(f.keyDate || new Date());
        while (true) {
          var r = await Api.svc.assets(kd, filter, select, 5000, skip);
          total = r["@odata.count"]; data = data.concat(r.value);
          bd.setText("Reading assets… " + data.length + " of " + total);
          if (r.value.length < 5000 || data.length >= 50000) { break; }
          skip += 5000;
        }
        if (!data.length) { bd.close(); MessageBox.information("No assets match the selection."); return; }
        Xlsx.save(this._sheet(cols, this._rowsFor(cols, data)), this._fileName(data.length + "_assets"));
        MessageToast.show(data.length + " assets downloaded");
      } catch (e) { MessageBox.error(e.message); } finally { bd.close(); }
    },

    // ================================================================ upload
    onFile: function (e) {
      var file = e.getParameter("files") && e.getParameter("files")[0];
      this._file = file || null;
      this._m.setProperty("/fileName", file ? file.name : "");
      if (file) { this.onUpload(); } // the upload starts as soon as the file is chosen
    },
    onFileType: function () { MessageBox.error(CSV_MSG); },
    _parseFile: async function (file) {
      // one layout everywhere: the Excel file from Download Template / Download Asset Data / Download Unposted Lines
      if (!/\.xlsx$/i.test(file.name)) { throw new Error(CSV_MSG); }
      var rows = Xlsx.read(await file.arrayBuffer());
      var title = String(((rows[0] || [])[0]) || "").trim();
      if (rows.length < 4 || title.indexOf(this._def.title) !== 0) {
        throw new Error("This file is not the " + this._def.title + " template. Use Download Template or Download Asset Data on this screen, " +
          "fill in the lines from row 5 and keep rows 1 to 4 as they are.");
      }
      return this._parseRows(rows);
    },
    _parseRows: function (rows) {
      var map = this._map, keyRow = -1;
      // the header row is the first one whose cells are mostly known technical names
      for (var i = 0; i < Math.min(rows.length, 15); i++) {
        var cells = (rows[i] || []).map(function (c) { return String(c == null ? "" : c).trim(); }).filter(Boolean);
        var known = cells.filter(function (c) { return map[c] || /^~/.test(c); }).length;
        if (cells.length && known >= Math.max(2, Math.ceil(cells.length * 0.6))) { keyRow = i; break; }
      }
      if (keyRow !== 3) { throw new Error("This file is not the " + this._def.title + " template: row 4 must hold the column names. Use Download Template or Download Asset Data."); }
      var heads = rows[keyRow].map(function (c) { return String(c == null ? "" : c).trim(); });
      var unknown = heads.filter(function (h) { return h && !map[h] && !/^~/.test(h); });
      var items = [], used = {}, cleaned = 0;
      for (var r = keyRow + 1; r < rows.length; r++) {
        var row = rows[r] || [], kv = {}, any = false;
        heads.forEach(function (h, ci) {
          var fd = map[h]; if (!h || !fd || /^~/.test(h)) { return; }
          var raw = row[ci], v;
          if (fd.t === "D") { v = normDate(raw); }
          else if (fd.t === "N") { v = normNum(raw); if (raw !== undefined && typeof raw !== "number" && v !== "" && String(raw).trim() !== v) { cleaned++; } }
          else if (fd.t === "B") { v = normBool(raw); }
          else { v = raw === undefined || raw === null ? "" : String(raw).trim(); }
          if (v !== "") { kv[h] = v; any = true; used[h] = true; }
        });
        if (!any) { continue; }
        if (!kv.CompanyCode) { kv.CompanyCode = "2000"; }
        if (this._proc !== "CREATE" && !kv.FixedAsset) { kv.FixedAsset = "0"; }
        items.push({
          LineNumber: items.length + 1, CompanyCode: (kv.CompanyCode || "").slice(0, 4),
          MasterFixedAsset: (kv.MasterFixedAsset || "").slice(0, 12), FixedAsset: (kv.FixedAsset || "").slice(0, 4),
          Payload: kvString(kv)
        });
      }
      return { items: items, fields: Object.keys(used), unknown: unknown, cleaned: cleaned };
    },
    onUpload: async function () {
      if (!this._file) { return; }
      var bd = new BusyDialog({ text: "Reading the file…" }); bd.open();
      try {
        var p = await this._parseFile(this._file);
        if (!p.items.length) { throw new Error("The file has no data rows."); }
        if (p.items.length > 20000) { throw new Error("The file has " + p.items.length + " rows - split it into files of up to 20,000 rows."); }
        bd.setText("Saving " + p.items.length + " lines…");
        var run = await Api.svc.createRun(this._proc, this._file.name, p.fields, p.items);
        bd.setText("Simulating " + p.items.length + " lines against SAP…");
        await Api.svc.simulate(run.RunUuid);
        bd.close();
        var note = [];
        if (p.unknown.length) { note.push("Columns not used: " + p.unknown.join(", ")); }
        if (p.cleaned) { note.push(p.cleaned + " amounts had separators or spaces removed"); }
        MessageToast.show(p.items.length + " lines uploaded and simulated" + (note.length ? " · " + note.join(" · ") : ""), { duration: 6000 });
        this._file = null; this._m.setProperty("/fileName", "");
        this.byId("file").clear();
        await this.loadRuns();
        this._router().navTo("file", { p: KEY[this._proc], run: run.RunUuid });
      } catch (e) { bd.close(); MessageBox.error(e.message); }
    },

    // ================================================================ runs and lines
    fmtTs: function (v) { return v ? new Date(v).toLocaleString("en-AU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }) : ""; },
    loadRuns: async function (select) {
      if (!this._proc) { return; }
      try {
        var runs = await Api.svc.runs(this._proc);
        this._allRuns = runs;
        this._m.setProperty("/runs", runs);
        var cur = typeof select === "string" ? select : null;
        if (cur) {
          var r = runs.filter(function (x) { return x.RunUuid === cur; })[0];
          if (r) { await this._openRun(r); }
        }
      } catch (e) { MessageBox.error("Could not read the uploads: " + e.message); }
    },
    onRunSearch: function (e) { this._runQ = (e.getParameter("newValue") || "").toLowerCase(); this._filterRuns(); },
    onRunDate: function (e) {
      var a = e.getParameter("from"), b = e.getParameter("to");
      this._runFrom = a ? new Date(a.getFullYear(), a.getMonth(), a.getDate()) : null;
      this._runTo = b ? new Date(b.getFullYear(), b.getMonth(), b.getDate(), 23, 59, 59) : (a ? new Date(a.getFullYear(), a.getMonth(), a.getDate(), 23, 59, 59) : null);
      this._filterRuns();
    },
    _filterRuns: function () {
      var q = this._runQ || "", f = this._runFrom, t = this._runTo;
      this._m.setProperty("/runs", (this._allRuns || []).filter(function (r) {
        var d = r.CreatedAt ? new Date(r.CreatedAt) : null;
        return (!q || [r.RunId, r.FileName, r.CreatedBy, r.StatusName].join(" ").toLowerCase().indexOf(q) >= 0) &&
          (!f || (d && d >= f && d <= t));
      }));
    },
    _selRuns: function () {
      return this.byId("runs").getSelectedItems().map(function (it) { return it.getBindingContext("ui").getObject(); });
    },
    onSimulateRuns: async function () {
      var sel = this._selRuns(); if (!sel.length) { MessageToast.show("Tick the uploads to simulate"); return; }
      var page = this.byId("pMain"); page.setBusy(true);
      try { for (var i = 0; i < sel.length; i++) { await Api.svc.simulate(sel[i].RunUuid); } MessageToast.show(sel.length + (sel.length === 1 ? " upload" : " uploads") + " simulated"); }
      catch (x) { MessageBox.error(x.message); }
      finally { page.setBusy(false); this.byId("runs").removeSelections(true); await this.loadRuns(); }
    },
    onPostRuns: async function () {
      var sel = this._selRuns(); if (!sel.length) { MessageToast.show("Tick the uploads to post"); return; }
      var page = this.byId("pMain"), chosen = [];
      page.setBusy(true);
      try {
        for (var i = 0; i < sel.length; i++) {
          var ls = await Api.svc.lines(sel[i].RunUuid);
          ls.forEach(function (l) { l._run = sel[i].RunUuid; });
          chosen = chosen.concat(ls);
        }
      } catch (x) { page.setBusy(false); MessageBox.error(x.message); return; }
      page.setBusy(false);
      this._m.setProperty("/run", null);
      this._postChosen(chosen);
    },
    onDeleteRuns: function () {
      var sel = this._selRuns(), that = this; if (!sel.length) { MessageToast.show("Tick the uploads to delete"); return; }
      var keep = sel.filter(function (r) { return r.PostedLines > 0; }), del = sel.filter(function (r) { return !r.PostedLines; });
      if (!del.length) { MessageBox.warning("Uploads with posted lines are kept as the record of what was posted."); return; }
      MessageBox.confirm("Delete " + del.length + (del.length === 1 ? " upload" : " uploads") + "? Nothing was posted from them." +
        (keep.length ? "\n" + keep.length + " with posted lines are kept." : ""), {
        onClose: async function (a) {
          if (a !== MessageBox.Action.OK) { return; }
          for (var i = 0; i < del.length; i++) { await Api.svc.deleteRun(del[i].RunUuid); }
          MessageToast.show(del.length + " deleted"); that.byId("runs").removeSelections(true); that.loadRuns();
        }
      });
    },
    onShowLog: async function () {
      var sel = this._selRuns(); if (!sel.length) { MessageToast.show("Tick an upload to see its log"); return; }
      await this._openRunMessages(sel, false);
    },
    onRunErrors: async function (e) { // click the error count on an upload row
      var o = e.getSource().getBindingContext("ui").getObject();
      await this._openRunMessages([o], true);
    },
    _openRunMessages: async function (runs, errorsOnly) {
      var page = this.byId("nav").getCurrentPage(), groups = [];
      page.setBusy(true);
      try {
        for (var i = 0; i < runs.length; i++) {
          var ls = await Api.svc.lines(runs[i].RunUuid);
          ls.forEach(function (l) {
            var msgs = uniq(l._Message).filter(function (m) { return !errorsOnly || m.Severity === "E" || m.Severity === "W"; });
            if (!msgs.length) { return; }
            groups.push({ title: (runs.length > 1 ? runs[i].RunId + " · " : "") + "Line " + l.LineNumber + " · asset " + l.MasterFixedAsset + "-" + l.FixedAsset,
              messages: msgs, fallback: l.MessageSummary });
          });
        }
      } catch (x) { MessageBox.error(x.message); return; } finally { page.setBusy(false); }
      if (!groups.length) { MessageToast.show(errorsOnly ? "No errors or warnings" : "No messages"); return; }
      Messages.open(this.getView(), (errorsOnly ? "Errors - " : "Log - ") + runs.map(function (r) { return r.RunId; }).join(", "),
        groups);
    },
    onRunSelect: function (e) {
      var o = e.getParameter("listItem").getBindingContext("ui").getObject();
      this._openRun(o);
    },
    _openRun: async function (run) {
      this._m.setProperty("/run", run);
      this.byId("pFile").setBusy(true);
      try {
        var lines = await Api.svc.lines(run.RunUuid), proc = this._proc, map = this._map;
        lines.forEach(function (l) {
          var kv = parseKv(l.Payload), before = parseKv(l.BeforeValues);
          l.assetLabel = proc === "CREATE" ? (l.ResultDocument && l.Status === "P" ? l.ResultDocument : (kv.AssetClass || "") + " (new)")
            : String(l.MasterFixedAsset || kv.MasterFixedAsset || "").replace(/^0+(?=\d)/, "") + "-" + String(l.FixedAsset || kv.FixedAsset || "0").replace(/^0+(?=\d)/, "");
          if (proc === "CREATE" && !l.AssetText) { l.AssetText = kv.FixedAssetDescription || ""; }
          var parts = [];
          Object.keys(kv).forEach(function (k) {
            if (["CompanyCode", "MasterFixedAsset", "FixedAsset"].indexOf(k) >= 0) { return; }
            var lab = (map[k] || {}).l || k;
            if (proc === "CHANGE") {
              if (k === "AssgmtValidFrom" || k === "DeprValidFrom") { parts.push(lab + ": " + dmy(kv[k])); return; }
              if (before[k] !== undefined) {
                if (String(before[k]).toUpperCase() === String(kv[k]).toUpperCase() || (before[k] !== "" && Number(before[k]) === Number(kv[k]) && !isNaN(Number(kv[k])))) { return; }
                parts.push(lab + ": " + (before[k] === "" ? "(blank)" : before[k]) + " → " + kv[k]);
              } else { parts.push(lab + ": → " + kv[k]); }
            } else { parts.push(lab + ": " + kv[k]); }
          });
          l.changeText = parts.join(" · ");
          if (!l.MessageSummary && !l.Status) { l.MessageSummary = "Not simulated"; }
        });
        this._m.setProperty("/lines", lines);
        this.applyLineFilter();
        this._setEstimate();
      } catch (e) { MessageBox.error(e.message); } finally { this.byId("pFile").setBusy(false); }
    },
    applyLineFilter: function () {
      var lines = this._m.getProperty("/lines") || [], f = this._m.getProperty("/lineFilter"), q = (this._lineQuery || "").toLowerCase();
      var cnt = { all: lines.length, ready: 0, error: 0, posted: 0 };
      lines.forEach(function (l) {
        if (l.Status === "R" || l.Status === "W") { cnt.ready++; } else if (l.Status === "E" || l.Status === "F") { cnt.error++; } else if (l.Status === "P") { cnt.posted++; }
      });
      this._m.setProperty("/cnt", cnt);
      this._m.setProperty("/linesView", lines.filter(function (l) {
        var okF = f === "all" || (f === "ready" && (l.Status === "R" || l.Status === "W")) || (f === "error" && (l.Status === "E" || l.Status === "F")) || (f === "posted" && l.Status === "P");
        var okQ = !q || [l.assetLabel, l.AssetText, l.MessageSummary, l.changeText, l.ResultDocument].join(" ").toLowerCase().indexOf(q) >= 0;
        return okF && okQ;
      }));
    },
    onLineSearch: function (e) { this._lineQuery = e.getParameter("newValue"); this.applyLineFilter(); },
    onMessages: function (e) {
      var o = e.getSource().getBindingContext("ui").getObject();
      Messages.open(this.getView(), "Messages - Line " + o.LineNumber + " · " + (o.assetLabel || ""),
        [{ title: "Line " + o.LineNumber, messages: uniq(o._Message), fallback: o.MessageSummary }]);
    },
    _msgCell: function (o) { // "1 error" in red / "2 warnings" in orange, like the STO app; otherwise the plain status text
      var sum = Messages.summary(uniq(o._Message).filter(function (m) { return m.Severity === "E" || m.Severity === "W"; }));
      o.msgState = /error/.test(sum) ? "Error" : /warning/.test(sum) ? "Warning" : o.Status === "P" ? "Success" : "None";
      o.msgText = sum || o.MessageSummary || "";
      o.msgIcon = o.msgState === "Error" ? "sap-icon://error" : o.msgState === "Warning" ? "sap-icon://alert" : "";
    },
    onGoDownload: function () { this._router().navTo("download", { p: KEY[this._proc] }); },
    onBack: function () {
      if (this._fileDirty() && this.byId("nav").getCurrentPage() === this.byId("pFile")) {
        var that = this;
        MessageBox.confirm("You have unsaved changes in the file. Leave without saving?", {
          onClose: function (a) { if (a === MessageBox.Action.OK) { that._fileRows = []; that.onToScenario(); } }
        });
        return;
      }
      this.onToScenario();
    },
    onMismatch: function (e) {
      if (e.getParameter("selected")) { this.onFieldsFa(); }
    },
    onFieldsFa: function () {
      this._m.getProperty("/fields").forEach(function (x) { x.sel = x.r || x.k === "FunctionalArea"; });
      this._m.refresh(true); this._countSel();
      MessageToast.show("Functional area selected - Valid From is added automatically; the cost centre and its functional area come as reference columns");
    },

    // ================================================================ actions on a run
    onSimulate: async function () {
      var run = this._m.getProperty("/run"); if (!run) { return; }
      var bd = new BusyDialog({ text: "Simulating against SAP…" }); bd.open();
      try { await Api.svc.simulate(run.RunUuid); bd.close(); MessageToast.show("Simulated"); await this.loadRuns(run.RunUuid); }
      catch (e) { bd.close(); MessageBox.error(e.message); }
    },
    onDeleteRunRow: function (e) {
      var o = e.getSource().getBindingContext("ui").getObject(), that = this;
      MessageBox.confirm("Delete upload " + o.RunId + " with its " + o.TotalLines + " lines? Nothing was posted from it.", {
        onClose: async function (a) {
          if (a !== MessageBox.Action.OK) { return; }
          var r = await Api.svc.deleteRun(o.RunUuid);
          if (r.ok) { MessageToast.show("Upload deleted"); that.loadRuns(); } else { MessageBox.error("Could not delete: HTTP " + r.status); }
        }
      });
    },
    onDeleteRun: function () {
      var run = this._m.getProperty("/run"), that = this; if (!run) { return; }
      if (run.PostedLines > 0) { MessageBox.warning("This upload has posted lines and is kept as the record of what was posted. Delete individual unposted lines instead."); return; }
      MessageBox.confirm("Delete upload " + run.RunId + " with its " + run.TotalLines + " lines? Nothing was posted from it.", {
        onClose: async function (a) {
          if (a !== MessageBox.Action.OK) { return; }
          var r = await Api.svc.deleteRun(run.RunUuid);
          if (r.ok) { MessageToast.show("Upload deleted"); that._m.setProperty("/run", null); that._fileRows = []; that.onToScenario(); }
          else { MessageBox.error("Could not delete: HTTP " + r.status); }
        }
      });
    },
    onDeleteLine: async function (e) {
      var o = e.getParameter("row").getBindingContext("ui").getObject(), run = this._m.getProperty("/run");
      var r = await Api.svc.deleteLine(o.ItemUuid);
      if (r.ok) { await Api.svc.recount(run.RunUuid); MessageToast.show("Line " + o.LineNumber + " deleted"); this.loadRuns(run.RunUuid); }
      else { MessageBox.error("Could not delete: HTTP " + r.status); }
    },
    onEditLine: function (e) {
      var o = e.getParameter("row").getBindingContext("ui").getObject();
      this._fileFocus = o.LineNumber;
      this.onOpenFile();
    },
    onDownloadUnposted: function () {
      var lines = (this._m.getProperty("/lines") || []).filter(function (l) { return l.Status !== "P"; });
      if (!lines.length) { MessageToast.show("Every line is posted"); return; }
      var run = this._m.getProperty("/run"), map = this._map;
      var used = (run.FieldsUsed || "").split(",").filter(Boolean);
      var cols = this._def.fields.filter(function (x) { return used.indexOf(x.k) >= 0 || x.r; });
      var extra = [{ k: "~Status", l: "Status (info)", g: "key" }, { k: "~Message", l: "Message (info)", g: "key" }];
      var rows = lines.map(function (l) {
        var kv = parseKv(l.Payload);
        return cols.map(function (c) { var v = kv[c.k] || ""; return c.t === "D" ? dmy(v) : v; })
          .concat([l.StatusName, (l._Message || []).filter(function (m) { return m.Severity === "E" || m.Severity === "W"; }).map(function (m) { return m.MessageText; }).join(" | ")]);
      });
      void map;
      Xlsx.save(this._sheet(cols, rows, extra), this._fileName("unposted_" + run.RunId));
    },

    // ================================================================ post
    _merged: function (l) {
      var kv = parseKv(l.Payload), before = String(l.BeforeValues || "").split(/\r?\n/);
      var prev = {};
      before.forEach(function (row) {
        var i = row.indexOf("=");
        if (row[0] === "~") { if (i > 1) { kv[row.slice(1, i)] = row.slice(i + 1); } }
        else if (i > 0) { prev[row.slice(0, i)] = row.slice(i + 1); }
      });
      if (this._proc === "CHANGE") { kv.__before = prev; }
      return kv;
    },
    // valid-from rules (CHANGE): mandatory when a time-dependent field is on the line, never in the past
    _vfProblems: function (kv, before) {
      if (this._proc !== "CHANGE") { return []; }
      var out = [], today = iso(this._m.getProperty("/today")), prev = before || kv.__before || {};
      // only a field that actually changes needs a valid-from date (same rule as the simulation)
      function differs(k) {
        if (prev[k] === undefined) { return true; }
        var a = String(prev[k]).toUpperCase(), b = String(kv[k]).toUpperCase();
        return a !== b && !(a !== "" && b !== "" && !isNaN(Number(a)) && !isNaN(Number(b)) && Number(a) === Number(b));
      }
      function filled(keys) { return keys.some(function (k) { return kv[k] !== undefined && kv[k] !== "" && differs(k); }); }
      [["AssgmtValidFrom", Fields.TDA, "Account Assignment Valid From"], ["DeprValidFrom", Fields.TDD, "Depreciation Terms Valid From"]].forEach(function (x) {
        if (!filled(x[1])) { return; }
        var v = kv[x[0]];
        if (!v) { out.push(x[2] + " is mandatory when a time-dependent field changes"); }
        else if (/^\d{4}-\d{2}-\d{2}$/.test(v) && v < today) { out.push(x[2] + " " + dmy(v) + " is in the past - no back-dating"); }
      });
      return out;
    },
    _setEstimate: function () {
      var ready = (this._m.getProperty("/cnt") || {}).ready || 0;
      if (!ready) { this._m.setProperty("/estimate", ""); return; }
      var secs = Math.ceil(ready * SEC_PER_LINE / WORKERS), t = secs < 90 ? secs + " seconds" : Math.round(secs / 60) + " minutes";
      this._m.setProperty("/estimate", ready + " lines ready · about " + t + " to post" + (ready > BATCH ?
        " · runs on this screen in batches of " + BATCH + " with a progress bar - keep the tab open; if it stops, Post again picks up where it left off (posted lines are skipped)" :
        " · posts straight away on this screen"));
    },

    onPost: function () {
      var tbl = this.byId("fileTable"), idx = tbl.getSelectedIndices(), that = this;
      if (this._fileDirty()) { MessageBox.information("Save and Simulate your changes first, then post."); return; }
      var byId = {}; (this._m.getProperty("/lines") || []).forEach(function (l) { byId[l.ItemUuid] = l; });
      var rows = idx.length ? idx.map(function (i) { return tbl.getContextByIndex(i).getObject(); }) : this._m.getProperty("/fileView");
      var chosen = rows.map(function (r) { return byId[r.ItemUuid]; }).filter(Boolean);
      this._postChosen(chosen);
    },
    _postChosen: function (chosen) {
      var that = this;
      var same = function (l) { return that._proc === "CHANGE" && (l._Message || []).some(function (m) { return /^Nothing to change/.test(m.MessageText || ""); }); };
      var already = chosen.filter(function (l) { return (l.Status === "R" || l.Status === "W") && same(l); }).length;
      var go = chosen.filter(function (l) { return (l.Status === "R" || l.Status === "W") && !same(l); });
      var blocked = go.filter(function (l) { return that._vfProblems(that._merged(l)).length; });
      go = go.filter(function (l) { return blocked.indexOf(l) < 0; });
      var skipped = chosen.length - go.length - blocked.length - already;
      if (!go.length) {
        MessageBox.information(already && !blocked.length ? "Every ready line already matches SAP - nothing to post." : blocked.length ? blocked.length + " lines need a Valid From date (today or later) before they can be posted - use Open File to add it." :
          "No lines are ready. Lines with errors have to be corrected and simulated again first.");
        return;
      }
      var warn = go.filter(function (l) { return l.Status === "W"; }).length;
      var proc = this._proc, extra = "";
      if (proc === "RETIRE" || proc === "REVAL") {
        var sum = {};
        go.forEach(function (l) {
          var kv = that._merged(l);
          var amt = Number(kv.AstRevenueAmountInTransCrcy || kv.FxdAstRevalAcqnAmtInFC || 0);
          var key = proc === "REVAL" ? (kv.DebitCreditCode === "H" ? "cost down (H)" : "cost up (S)") : "revenue";
          sum[key] = (sum[key] || 0) + amt;
        });
        extra = "\n" + Object.keys(sum).map(function (k) { return "Total " + k + ": " + sum[k].toLocaleString("en-AU", { minimumFractionDigits: 2 }); }).join("\n");
      }
      var secs = Math.ceil(go.length * SEC_PER_LINE / WORKERS), t = secs < 90 ? secs + " seconds" : "about " + Math.round(secs / 60) + " minutes";
      var verb = proc === "CHANGE" ? "Change " + go.length + " assets in SAP" : proc === "CREATE" ? "Create " + go.length + " assets in SAP" : "Post " + go.length + " lines to SAP";
      MessageBox.confirm(verb + "?" + (warn ? "\n" + warn + " of them have warnings." : "") +
        (blocked.length ? "\n" + blocked.length + " lines are held back: Valid From missing or in the past." : "") +
        (skipped ? "\n" + skipped + " selected lines are not ready and are skipped." : "") +
        (already ? "\n" + already + " lines already match SAP and are skipped." : "") + extra +
        "\n\nEstimated time: " + t + (go.length > BATCH ? ", in batches of " + BATCH + ". Keep this tab open. You can stop at any time; Post again carries on with the lines that are left." : ".") +
        "\nPosted under your own user. It cannot be undone from this app.", {
        title: "Confirm", emphasizedAction: MessageBox.Action.OK,
        onClose: function (a) { if (a === MessageBox.Action.OK) { that._postLines(go); } }
      });
    },

    // posts in batches of BATCH lines, WORKERS at a time; lines of the same asset stay in file order on one worker
    _postLines: async function (go) {
      var that = this, run = this._m.getProperty("/run"), proc = this._proc;
      var st = { done: 0, ok: 0, bad: 0, stop: false, t0: Date.now(), unrecorded: [] };
      var chain = Promise.resolve();
      function serial(fn) { var p = chain.then(fn, fn); chain = p.then(function () {}, function () {}); return p; }
      var pi = new ProgressIndicator({ percentValue: 0, displayValue: "0 of " + go.length, showValue: true, state: "Information", width: "100%" });
      var txt = new Text({ text: "Starting…" }).addStyleClass("sapUiSmallMarginTop");
      var dlg = new Dialog({ title: (proc === "CHANGE" ? "Changing assets" : "Posting") + " - " + go.length + " lines", contentWidth: "34rem", type: "Message",
        content: [new VBox({ items: [pi, txt] }).addStyleClass("sapUiSmallMargin")],
        endButton: new Button({ text: "Stop after the current lines", press: function () { st.stop = true; this.setEnabled(false); txt.setText("Stopping after the lines in progress…"); } }),
        escapeHandler: function (p) { p.reject(); } });
      dlg.open();
      var wake = null;
      try { if (navigator.wakeLock) { wake = await navigator.wakeLock.request("screen"); } } catch (e) { wake = null; }
      function upd() {
        var el = (Date.now() - st.t0) / 1000, rate = st.done ? el / st.done : SEC_PER_LINE / WORKERS, left = Math.ceil((go.length - st.done) * rate);
        pi.setPercentValue(Math.round(st.done * 100 / go.length));
        pi.setDisplayValue(st.done + " of " + go.length);
        pi.setState(st.bad ? "Warning" : "Information");
        txt.setText(st.ok + " done · " + st.bad + " failed · about " + (left < 90 ? left + " s" : Math.round(left / 60) + " min") + " left");
      }
      for (var b = 0; b < go.length && !st.stop; b += BATCH) {
        var batch = go.slice(b, b + BATCH), queues = {}, keys = [];
        batch.forEach(function (l) {
          var k = l.CompanyCode + "/" + l.MasterFixedAsset + "/" + l.FixedAsset;
          if (!queues[k]) { queues[k] = []; keys.push(k); }
          queues[k].push(l);
        });
        var lanes = [];
        for (var w = 0; w < WORKERS; w++) { lanes.push([]); }
        keys.forEach(function (k, i) { lanes[i % WORKERS] = lanes[i % WORKERS].concat(queues[k]); });
        await Promise.all(lanes.map(async function (lane) {
          for (var i = 0; i < lane.length && !st.stop; i++) {
            var l = lane[i], kv = that._merged(l), res;
            try { res = await Api.post(proc, kv, l.LineNumber); }
            catch (e) { res = { ok: false, msgs: [{ t: "E", id: "", text: e.message }] }; }
            // results are written one at a time: the upload is locked while a line is updated, so parallel writes collide
            var rec = await serial(async function () {
              for (var t = 0; t < 4; t++) {
                try { var rr = await Api.svc.record(l.ItemUuid, res.ok ? "P" : "F", res.ok ? res.doc : "", res.msgs); if (rr && rr.ok) { return true; } }
                catch (e) { /* retry */ }
                await new Promise(function (ok) { setTimeout(ok, 400 * (t + 1)); });
              }
              return false;
            });
            if (!rec) { st.unrecorded.push(l.LineNumber); }
            st.done++; if (res.ok) { st.ok++; } else { st.bad++; }
            upd();
          }
        }));
        var touched = {};
        batch.forEach(function (l) { touched[l._run || (run || {}).RunUuid] = true; });
        await Promise.all(Object.keys(touched).filter(Boolean).map(function (u) {
          return serial(function () { return Api.svc.recount(u).catch(function () { /* next batch */ }); });
        }));
      }
      if (wake) { try { wake.release(); } catch (e) { /* ignore */ } }
      dlg.close(); dlg.destroy();
      var secs = Math.round((Date.now() - st.t0) / 1000);
      MessageBox[st.bad ? "warning" : "success"](st.ok + " posted in " + (secs < 90 ? secs + " seconds" : Math.round(secs / 60) + " minutes") +
        (st.bad ? ", " + st.bad + " failed - see the Errors filter for SAP's message on each" : "") +
        (st.unrecorded.length ? "\nThe result of lines " + st.unrecorded.join(", ") + " could not be saved in the app (the change itself went through). Simulate Again marks them as already matching SAP." : "") +
        (st.stop ? "\nStopped before the end - " + (go.length - st.done) + " lines are left. Post again to carry on." : ""));
      if (that.byId("nav").getCurrentPage() === that.byId("pFile") && run) { await that.loadRuns(run.RunUuid); that._buildFile(); }
      else { await that.loadRuns(); }
    },

    // ================================================================ file (edit lines like the STO app)
    onOpenFile: function () {
      var run = this._m.getProperty("/run"); if (!run) { return; }
      this._router().navTo("file", { p: KEY[this._proc], run: run.RunUuid });
    },
    _onFileRoute: async function (e) {
      this._entry = null;
      var args = e.getParameter("arguments"), id = args.run;
      if (this._setProcess(PROC[args.p] || "CHANGE")) { this._allRuns = null; }
      var run = this._m.getProperty("/run");
      this.byId("nav").to(this.byId("pFile"));
      if (!run || run.RunUuid !== id) {
        var runs = await Api.svc.runs(this._proc); this._allRuns = runs; this._m.setProperty("/runs", runs);
        run = runs.filter(function (r) { return r.RunUuid === id; })[0];
        if (!run) { MessageBox.error("This upload no longer exists."); this.onToScenario(); return; }
        await this._openRun(run);
      }
      this._buildFile();
    },
    _fileCols: function () {
      var run = this._m.getProperty("/run"), def = this._def, used = (run.FieldsUsed || "").split(",").filter(Boolean);
      var lines = this._m.getProperty("/lines") || [];
      lines.forEach(function (l) { Object.keys(parseKv(l.Payload)).forEach(function (k) { if (used.indexOf(k) < 0) { used.push(k); } }); });
      var needA = def.fields.some(function (x) { return x.td === "A" && used.indexOf(x.k) >= 0; });
      var needD = def.fields.some(function (x) { return x.td === "D" && used.indexOf(x.k) >= 0; });
      return def.fields.filter(function (x) {
        return x.r || used.indexOf(x.k) >= 0 || (x.auto === "A" && needA) || (x.auto === "D" && needD);
      });
    },
    _buildFile: function () {
      var that = this, tbl = this.byId("fileTable"), cols = this._fileCols(), map = this._map;
      this._fcols = cols;
      this._fileRows = (this._m.getProperty("/lines") || []).map(function (l) {
        var kv = parseKv(l.Payload), row = { ItemUuid: l.ItemUuid, LineNumber: l.LineNumber, Status: l.Status, StatusName: l.StatusName,
          StatusCriticality: l.StatusCriticality, MessageSummary: l.MessageSummary, _Message: l._Message, assetLabel: l.assetLabel,
          locked: l.Status === "P", dirty: false, isNew: false, v: {}, before: {} };
        that._msgCell(row);
        String(l.BeforeValues || "").split(/\r?\n/).forEach(function (x) { var i = x.indexOf("="); if (i > 0 && x[0] !== "~") { row.before[x.slice(0, i)] = x.slice(i + 1); } });
        cols.forEach(function (c) { row.v[c.k] = c.t === "D" ? dmy(kv[c.k] || "") : (kv[c.k] || ""); });
        row.extra = {}; Object.keys(kv).forEach(function (k) { if (!cols.some(function (c) { return c.k === k; })) { row.extra[k] = kv[k]; } });
        return row;
      });
      tbl.destroyColumns();
      tbl.addColumn(new UiColumn({ width: "4rem", label: new Label({ text: "Line" }), template: new Text({ text: "{ui>LineNumber}" }) }));
      tbl.addColumn(new UiColumn({ width: "8rem", label: new Label({ text: "Status" }), template: new ObjectStatus({
        text: "{= ${ui>dirty} ? 'Changed' : ${ui>StatusName}}", icon: "{= ${ui>dirty} ? 'sap-icon://edit' : ${ui>locked} ? 'sap-icon://locked' : ''}",
        state: "{= ${ui>dirty} ? 'Information' : ${ui>StatusCriticality} === 3 ? 'Success' : ${ui>StatusCriticality} === 2 ? 'Warning' : ${ui>StatusCriticality} === 1 ? 'Error' : 'None'}" }) }));
      tbl.addColumn(new UiColumn({ width: "16rem", label: new Label({ text: "Message" }), template: new ObjectStatus({ text: "{ui>msgText}", state: "{ui>msgState}",
        icon: "{ui>msgIcon}", active: true, press: this.onMessages.bind(this), tooltip: "Click to see the message details" }) }));
      cols.forEach(function (c) {
        // few columns: let them share the full width; many columns: fixed widths and a scroll bar
        var w = cols.length <= 10 ? undefined : Math.max(7, Math.min(16, Math.round((c.l.length + 2) * 0.6))) + "rem";
        var key = c.k === "CompanyCode" || c.k === "MasterFixedAsset" || c.k === "FixedAsset";
        var editable = key ? "{= !${ui>locked} && ${ui>isNew}}" : "{= !${ui>locked}}";
        var vs = c.auto ? "{= ${ui>vfErr/" + c.k + "} ? 'Error' : 'None'}" : "None", vst = c.auto ? "{ui>vfErr/" + c.k + "}" : "";
        var tpl = c.t === "D" || /Date$|ValidFrom$/.test(c.k)
          ? new DatePicker({ value: "{ui>v/" + c.k + "}", valueFormat: "dd/MM/yyyy", displayFormat: "dd/MM/yyyy", placeholder: "dd/mm/yyyy",
              editable: editable, change: that._onCell.bind(that), valueState: vs, valueStateText: vst })
          : new Input(Object.assign({ value: "{ui>v/" + c.k + "}", editable: editable, liveChange: that._onCell.bind(that), valueState: vs, valueStateText: vst },
              FIELD_VH[c.k] ? { showValueHelp: true, valueHelpRequest: that._onCellVH.bind(that, c.k) } : {}));
        tbl.addColumn(new UiColumn({ width: w, minWidth: 110, label: new Label({ text: c.l + (c.r || c.auto ? " *" : ""), wrapping: true, tooltip: c.k }),
          template: tpl }));
      });
      this._fileRows.forEach(function (r) { that._checkRow(r); });
      this.applyFileFilter();
      if (this._fileFocus) {
        var n = this._fileFocus; this._fileFocus = null;
        var i = this._m.getProperty("/fileView").findIndex(function (r) { return r.LineNumber === n; });
        if (i >= 0) { setTimeout(function () { tbl.setFirstVisibleRow(Math.max(0, i - 2)); }, 50); }
      }
    },
    _rowKv: function (r) {
      var kv = Object.assign({}, r.extra || {});
      this._fcols.forEach(function (c) {
        var v = String(r.v[c.k] == null ? "" : r.v[c.k]).trim();
        if (c.t === "D") { v = normDate(v); } else if (c.t === "N") { v = normNum(v); } else if (c.t === "B") { v = normBool(v); }
        if (v !== "") { kv[c.k] = v; } else { delete kv[c.k]; }
      });
      return kv;
    },
    _checkRow: function (r) {
      var kv = this._rowKv(r), errs = {}, list = this._vfProblems(kv, r.before);
      list.forEach(function (t) { errs[/^Depreciation/.test(t) ? "DeprValidFrom" : "AssgmtValidFrom"] = t; });
      r.vfErr = errs;
    },
    _onCell: function (e) {
      var src = e.getSource(), r = src.getBindingContext("ui").getObject(), path = src.getBinding("value").getPath();
      r.v[path.replace(/^v\//, "")] = e.getParameter("value");
      r.dirty = true; this._checkRow(r);
      this._m.refresh(); this._countFile();
    },
    _onCellVH: function (k, e) {
      var that = this, src = e.getSource(), r = src.getBindingContext("ui").getObject();
      this._openVH(FIELD_VH[k], false, r.v.CompanyCode || this._m.getProperty("/f/cc"), function (sel) {
        r.v[k] = sel[0]; r.dirty = true; that._checkRow(r);
        that._m.refresh(); that._countFile();
      });
    },
    _fileDirty: function () { return (this._fileRows || []).some(function (r) { return r.dirty; }); },
    _countFile: function () {
      var rows = this._fileRows || [], c = { all: rows.length, error: 0, ready: 0, dirty: 0, locked: 0 };
      rows.forEach(function (r) {
        if (r.dirty) { c.dirty++; }
        if (r.locked) { c.locked++; }
        if (r.Status === "E" || r.Status === "F" || Object.keys(r.vfErr || {}).length) { c.error++; } else if (r.Status === "R" || r.Status === "W") { c.ready++; }
      });
      this._m.setProperty("/fcnt", c);
    },
    applyFileFilter: function () {
      var f = this._m.getProperty("/fileFilter"), q = (this._fileQuery || "").toLowerCase();
      this._countFile();
      this._m.setProperty("/fileView", (this._fileRows || []).filter(function (r) {
        var err = r.Status === "E" || r.Status === "F" || Object.keys(r.vfErr || {}).length;
        var okF = f === "all" || (f === "error" && err) || (f === "ready" && !err && (r.Status === "R" || r.Status === "W")) || (f === "dirty" && r.dirty);
        var okQ = !q || (r.assetLabel + " " + r.MessageSummary + " " + Object.keys(r.v).map(function (k) { return r.v[k]; }).join(" ")).toLowerCase().indexOf(q) >= 0;
        return okF && okQ;
      }));
    },
    onFileSearch: function (e) { this._fileQuery = e.getParameter("newValue"); this.applyFileFilter(); },
    onAddLine: function () {
      var rows = this._fileRows || [], max = rows.reduce(function (m, r) { return Math.max(m, r.LineNumber); }, 0), v = {};
      var vf = iso(this._m.getProperty("/f/validFrom"));
      this._fcols.forEach(function (c) { v[c.k] = c.auto ? dmy(vf) : (c.def || ""); });
      var r = { ItemUuid: null, LineNumber: max + 1, Status: "", StatusName: "New", StatusCriticality: 0, MessageSummary: "Not saved yet", _Message: [],
        assetLabel: "(new)", locked: false, dirty: true, isNew: true, v: v, extra: {} };
      this._checkRow(r);
      rows.push(r);
      this._m.setProperty("/fileFilter", "all");
      this.applyFileFilter();
      var tbl = this.byId("fileTable");
      setTimeout(function () { tbl.setFirstVisibleRow(Math.max(0, rows.length - 3)); }, 50);
    },
    onDeleteFileLines: function () {
      var tbl = this.byId("fileTable"), that = this, idx = tbl.getSelectedIndices();
      var sel = idx.map(function (i) { return tbl.getContextByIndex(i).getObject(); });
      if (!sel.length) { MessageToast.show("Select the lines to delete"); return; }
      if (sel.some(function (r) { return r.locked; })) { MessageBox.warning("Posted lines are the record of what was posted and cannot be deleted."); return; }
      MessageBox.confirm("Delete " + sel.length + " lines from this upload?", {
        onClose: async function (a) {
          if (a !== MessageBox.Action.OK) { return; }
          that.byId("pFile").setBusy(true);
          for (var i = 0; i < sel.length; i++) { if (sel[i].ItemUuid) { await Api.svc.deleteLine(sel[i].ItemUuid); } }
          that._fileRows = that._fileRows.filter(function (r) { return sel.indexOf(r) < 0; });
          tbl.clearSelection();
          var run = that._m.getProperty("/run");
          await Api.svc.recount(run.RunUuid);
          that.byId("pFile").setBusy(false);
          MessageToast.show(sel.length + " lines deleted");
          that.applyFileFilter();
        }
      });
    },
    onSaveFile: async function (e) {
      var sim = e.getSource().data("sim") === "X", that = this, run = this._m.getProperty("/run");
      var dirty = (this._fileRows || []).filter(function (r) { return r.dirty; });
      var page = this.byId("pFile");
      page.setBusy(true);
      var bad = [];
      for (var i = 0; i < dirty.length; i++) {
        var r = dirty[i], kv = this._rowKv(r), res;
        if (r.isNew) {
          if (!kv.CompanyCode) { kv.CompanyCode = "2000"; }
          if (this._proc !== "CREATE" && !kv.FixedAsset) { kv.FixedAsset = "0"; }
          res = await Api.svc.addLine(run.RunUuid, { LineNumber: r.LineNumber, CompanyCode: (kv.CompanyCode || "").slice(0, 4),
            MasterFixedAsset: (kv.MasterFixedAsset || "").slice(0, 12), FixedAsset: (kv.FixedAsset || "").slice(0, 4), Payload: kvString(kv) });
        } else {
          res = await Api.svc.updatePayload(r.ItemUuid, kvString(kv));
        }
        if (!res.ok) { bad.push("Line " + r.LineNumber + ": " + (((res.json || {}).error || {}).message || "HTTP " + res.status)); }
      }
      try {
        if (sim || dirty.length) { await Api.svc.simulate(run.RunUuid); }
      } catch (x) { bad.push("Simulate: " + x.message); }
      await this.loadRuns(run.RunUuid);
      page.setBusy(false);
      this._buildFile();
      if (bad.length) { MessageBox.error("Some lines could not be saved:\n" + bad.join("\n")); }
      else { MessageToast.show(dirty.length + " lines saved" + " and simulated"); }
      void that;
    }
  });
});
