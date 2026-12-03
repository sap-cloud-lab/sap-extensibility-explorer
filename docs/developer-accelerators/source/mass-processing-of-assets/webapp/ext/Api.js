sap.ui.define([], function () {
  "use strict";
  var SVC = "/sap/opu/odata4/sap/zui_cfa_amp_o4/srvd/sap/zui_cfa_amp/0001/";
  var API = {
    CHANGE: "/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/",
    CREATE: "/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/",
    RETIRE: "/sap/opu/odata4/sap/api_fixedassetretirement/srvd_a2x/sap/fixedassetretirement/0001/",
    REVAL: "/sap/opu/odata4/sap/api_fixedassetrevaluation/srvd_a2x/sap/fixedassetrevaluation/0001/"
  };
  var tokens = {};

  async function token(base) {
    if (tokens[base]) { return tokens[base]; }
    var r = await fetch(base, { headers: { "x-csrf-token": "fetch", Accept: "application/json" }, credentials: "same-origin" });
    tokens[base] = r.headers.get("x-csrf-token");
    return tokens[base];
  }
  async function call(base, method, path, body, extra) {
    for (var attempt = 0; attempt < 2; attempt++) {
      var h = Object.assign({ Accept: "application/json", "Content-Type": "application/json" }, extra || {});
      if (method !== "GET") { h["x-csrf-token"] = await token(base); }
      var r = await fetch(base + path, { method: method, headers: h, body: body ? JSON.stringify(body) : undefined, credentials: "same-origin" });
      if (r.status === 403 && /required/i.test(r.headers.get("x-csrf-token") || "")) { delete tokens[base]; continue; }
      var t = await r.text(), j = null;
      try { j = t ? JSON.parse(t) : null; } catch (e) { j = { raw: t }; }
      return { status: r.status, ok: r.status < 300, json: j, headers: r.headers };
    }
  }
  function errText(j) {
    if (!j) { return [{ t: "E", id: "", text: "No response" }]; }
    var e = j.error || j, list = [];
    if (e.message) { list.push({ t: "E", id: e.code || "", text: e.message }); }
    (e.details || []).forEach(function (d) { list.push({ t: d["@Common.numericSeverity"] === 3 || d["@SAP__common.numericSeverity"] === 3 ? "W" : "E", id: d.code || "", text: d.message }); });
    if (!list.length && e.raw) { list.push({ t: "E", id: "", text: String(e.raw).replace(/<[^>]+>/g, " ").slice(0, 200) }); }
    return list;
  }

  // ------------------------------------------------------------------ our service
  var svc = {
    base: SVC,
    async runs(process) {
      var r = await call(SVC, "GET", "UploadRun?$filter=Process eq '" + process + "'&$orderby=CreatedAt desc&$top=200" +
        "&$select=RunUuid,Process,RunId,FileName,Status,StatusName,StatusCriticality,TotalLines,OkLines,WarningLines,ErrorLines,PostedLines,FailedLines,CreatedBy,CreatedAt,SimulatedAt,FieldsUsed");
      if (!r.ok) { throw new Error((errText(r.json)[0] || {}).text || ("HTTP " + r.status)); }
      return r.json.value;
    },
    async allRuns() {
      var r = await call(SVC, "GET", "UploadRun?$orderby=CreatedAt desc&$top=500" +
        "&$select=RunUuid,Process,RunId,FileName,Status,StatusName,StatusCriticality,TotalLines,OkLines,WarningLines,ErrorLines,PostedLines,FailedLines,CreatedBy,CreatedAt");
      if (!r.ok) { throw new Error((errText(r.json)[0] || {}).text || ("HTTP " + r.status)); }
      return r.json.value;
    },
    async lines(run) {
      var all = [], skip = 0;
      while (true) {
        var r = await call(SVC, "GET", "UploadRun(RunUuid=" + run + ")/_Item?$orderby=LineNumber&$top=2000&$skip=" + skip +
          "&$expand=_Message($orderby=SortNo)");
        if (!r.ok) { throw new Error((errText(r.json)[0] || {}).text || ("HTTP " + r.status)); }
        all = all.concat(r.json.value); if (r.json.value.length < 2000) { break; } skip += 2000;
      }
      return all;
    },
    async createRun(process, fileName, fields, items) {
      var body = { Process: process, FileName: fileName, FieldsUsed: fields.join(","), _Item: items };
      var r = await call(SVC, "POST", "UploadRun", body);
      if (!r.ok) { throw new Error((errText(r.json)[0] || {}).text || ("HTTP " + r.status)); }
      return r.json;
    },
    async simulate(run) {
      var r = await call(SVC, "POST", "UploadRun(RunUuid=" + run + ")/com.sap.gateway.srvd.zui_cfa_amp.v0001.simulate", {}, { "If-Match": "*" });
      if (!r.ok) { throw new Error((errText(r.json)[0] || {}).text || ("HTTP " + r.status)); }
      return r.json;
    },
    async recount(run) {
      return call(SVC, "POST", "UploadRun(RunUuid=" + run + ")/com.sap.gateway.srvd.zui_cfa_amp.v0001.recount", {}, { "If-Match": "*" });
    },
    async record(item, status, doc, msgs) {
      var m = (msgs || []).map(function (x) { return [x.t, (x.id || "").slice(0, 20), "", String(x.text || "").replace(/[\r\n|]/g, " ").slice(0, 250)].join("|"); }).join("\n");
      return call(SVC, "POST", "UploadLine(ItemUuid=" + item + ")/com.sap.gateway.srvd.zui_cfa_amp.v0001.recordResult",
        { Status: status, ResultDocument: String(doc || "").slice(0, 40), Messages: m }, { "If-Match": "*" });
    },
    async updatePayload(item, payload) {
      return call(SVC, "PATCH", "UploadLine(ItemUuid=" + item + ")", { Payload: payload }, { "If-Match": "*" });
    },
    async addLine(run, item) {
      return call(SVC, "POST", "UploadRun(RunUuid=" + run + ")/_Item", item, { "If-Match": "*" });
    },
    async deleteLine(item) { return call(SVC, "DELETE", "UploadLine(ItemUuid=" + item + ")", null, { "If-Match": "*" }); },
    async deleteRun(run) { return call(SVC, "DELETE", "UploadRun(RunUuid=" + run + ")", null, { "If-Match": "*" }); },
    // value helps: one entity, Kind = BUKRS, ANLKL, ANLN1, KOSTL, PRCTR, WERKS, STORT, FKBER
    async vh(kind, search, code2, top) {
      var f = "Kind eq '" + kind + "'" + (code2 ? " and Code2 eq '" + String(code2).replace(/'/g, "''") + "'" : "");
      var p = "ValueHelp?$filter=" + encodeURIComponent(f) + "&$top=" + (top || 500) + "&$count=true&$orderby=Code" +
        (search ? "&$search=" + encodeURIComponent(search) : "");
      var r = await call(SVC, "GET", p);
      if (!r.ok) { throw new Error((errText(r.json)[0] || {}).text || ("HTTP " + r.status)); }
      return r.json;
    },
    async assets(keyDate, filter, select, top, skip) {
      var p = "AssetData(P_KeyDate=" + keyDate + ")/Set?$count=true&$top=" + top + "&$skip=" + skip +
        (filter ? "&$filter=" + encodeURIComponent(filter) : "") + (select ? "&$select=" + select : "") + "&$orderby=CompanyCode,MasterFixedAsset,FixedAsset";
      var r = await call(SVC, "GET", p);
      if (!r.ok) { throw new Error((errText(r.json)[0] || {}).text || ("HTTP " + r.status)); }
      return r.json;
    }
  };

  // ------------------------------------------------------------------ SAP asset APIs
  function q(v) { return "'" + String(v).replace(/'/g, "''") + "'"; }
  function num(v) { return v === "" || v == null ? undefined : Number(v); }
  function bool(v) { return v === "X" || v === true; }
  function pick(kv, keys, types) {
    var o = {}, any = false;
    keys.forEach(function (k) {
      if (kv[k] !== undefined && kv[k] !== "") {
        var t = types[k] || "C";
        o[k] = t === "N" ? num(kv[k]) : t === "B" ? bool(kv[k]) : kv[k];
        any = true;
      }
    });
    return any ? o : null;
  }
  function area(v) { return String(parseInt(v || "1", 10)); }

  var GEN = ["FixedAssetDescription", "AssetAdditionalDescription", "AssetSerialNumber", "FixedAssetOrderDate", "BaseUnitSAPCode", "BaseUnitISOCode"];
  var INV = ["Inventory", "LastInventoryDate", "InventoryNote", "InventoryIsCounted"];
  var ORG = ["Supplier", "AssetCountryOfOrigin", "AssetManufacturerName", "OriginalCompanyCode", "OriginalMasterFixedAsset", "OriginalFixedAsset",
    "OriginalFixedAssetValueDate", "OriginalAcquisitionFiscalYear", "OriginalAcquisitionAmount", "OriginalAcquisitionCurrency", "InHouseProdnPercent",
    "AssetTypeName", "PartnerCompany", "AssetIsAcquiredUsed"];
  var ACC = ["CostCenter", "WBSElementExternalID", "ProfitCenter", "Segment", "Plant", "AssetLocation", "Room", "VehicleLicensePlateNumber",
    "TaxJurisdiction", "BusinessPlace", "Fund", "GrantID", "FunctionalArea"];
  var VAL = ["NegativeAmountIsAllowed", "DepreciationStartDate", "SpecialDeprStartDate", "AssetOpgReadinessDate", "DeprKeyChangeoverYear",
    "DeprKeyChangeoverPeriod", "ExpiredUsefulLifeInYrs", "ExpiredUsefulLifeInPerds", "SpclExpiredUsefulLifeInYrs", "SpclExpiredUsefulLifeInPerds"];
  var TBV = ["DepreciationKey", "DepreciationProfile", "PlannedUsefulLifeInYears", "PlannedUsefulLifeInPeriods", "VariableDeprPercent",
    "AcqnProdnCostScrapPercent", "DeprCalcBaseValuePercent", "ShiftOperationFactor", "IsShutDown", "ScrapAmountInCoCodeCrcy",
    "FixedAssetUsageObject", "AssetRevaluationIndex"];
  var NUMS = { InHouseProdnPercent: "N", OriginalAcquisitionAmount: "N", VariableDeprPercent: "N", AcqnProdnCostScrapPercent: "N", DeprCalcBaseValuePercent: "N", ShiftOperationFactor: "N", ScrapAmountInCoCodeCrcy: "N",
    InventoryIsCounted: "B", AssetIsAcquiredUsed: "B", IsShutDown: "B", NegativeAmountIsAllowed: "B", AssetIsForPostCapitalization: "B",
    AstRevenueAmountInTransCrcy: "N", AstRtrmtAmtInTransCrcy: "N", FxdAstRetirementRatioInPercent: "N", FxdAstRtrmtQuantityInBaseUnit: "N",
    FxdAstRevalAcqnAmtInFC: "N", FxdAstRevalCYrDeprAmtInFC: "N", FxdAstRevalPrYrDeprAmtInFC: "N" };

  // ensure the TD-dependent values (like Plant + Location) are complete for a new period: the API copies untouched fields
  // send only what changes: SAP refuses fields it derives (profit centre from cost centre) even when unchanged
  function same(a, b) {
    if (a === undefined) { return false; }
    a = String(a); b = String(b);
    if (a.toUpperCase() === b.toUpperCase()) { return true; }
    return a !== "" && b !== "" && !isNaN(Number(a)) && !isNaN(Number(b)) && Number(a) === Number(b);
  }
  function onlyChanged(kv) {
    var before = kv.__before || {}, out = {};
    Object.keys(kv).forEach(function (k) {
      if (k === "__before") { return; }
      if (["CompanyCode", "MasterFixedAsset", "FixedAsset", "AssgmtValidFrom", "AssgmtAction", "DeprValidFrom", "DeprAction", "AssetDepreciationArea", "Ledger"].indexOf(k) >= 0 ||
        !same(before[k], kv[k])) { out[k] = kv[k]; }
    });
    return out;
  }
  function changeBody(kv) {
    kv = onlyChanged(kv);
    var b = {};
    var g = pick(kv, GEN, NUMS); if (g) { b._General = g; }
    var i = pick(kv, INV, NUMS); if (i) { b._Inventory = i; }
    var o = pick(kv, ORG, NUMS); if (o) { b._Origin = o; }
    var a = pick(kv, ACC, NUMS);
    if (a) { a.ValidityStartDate = kv.AssgmtValidFrom; a.FixedAssetObjectActionCode = kv.AssgmtAction || "02"; b._AccountAssignment = [a]; }
    var l = pick(kv, ["AssetCapitalizationDate", "AssetDeactivationDate"], NUMS);
    var v = pick(kv, VAL, NUMS), t = pick(kv, TBV, NUMS);
    if (l || v || t) {
      var led = Object.assign({ Ledger: kv.Ledger || "0L", FixedAssetObjectActionCode: "02" }, l || {});
      if (v || t) {
        var val = Object.assign({ AssetDepreciationArea: area(kv.AssetDepreciationArea), FixedAssetObjectActionCode: "02" }, v || {});
        if (t) { val._TimeBasedValuation = [Object.assign({ ValidityStartDate: kv.DeprValidFrom, FixedAssetObjectActionCode: kv.DeprAction || "02" }, t)]; }
        led._Valuation = [val];
      }
      b._Ledger = [led];
    }
    return b;
  }
  function createBody(kv) {
    var b = { CompanyCode: kv.CompanyCode };
    if (kv.MasterFixedAsset) { b.MasterFixedAsset = kv.MasterFixedAsset; } else { b.AssetClass = kv.AssetClass; }
    b.AssetIsForPostCapitalization = bool(kv.AssetIsForPostCapitalization);
    var g = pick(kv, GEN, NUMS); if (g) { b._General = g; }
    var i = pick(kv, INV, NUMS); if (i) { b._Inventory = i; }
    var o = pick(kv, ORG, NUMS); if (o) { b._Origin = o; }
    var a = pick(kv, ACC, NUMS); if (a) { b._AccountAssignment = a; }
    var v = pick(kv, VAL, NUMS), t = pick(kv, TBV, NUMS);
    if (kv.AssetCapitalizationDate || v || t) {
      var led = { Ledger: kv.Ledger || "0L" };
      if (kv.AssetCapitalizationDate) { led.AssetCapitalizationDate = kv.AssetCapitalizationDate; }
      if (v || t) {
        var val = Object.assign({ AssetDepreciationArea: area(kv.AssetDepreciationArea) }, v || {});
        if (t) { val._TimeBasedValuation = [t]; }
        led._Valuation = [val];
      }
      b._Ledger = [led];
    }
    return b;
  }
  var RET = ["BusinessTransactionType", "CompanyCode", "MasterFixedAsset", "FixedAsset", "DocumentDate", "PostingDate", "AssetValueDate",
    "FxdAstRetirementRevenueType", "AstRevenueAmountInTransCrcy", "FxdAstRtrmtRevnTransCrcy", "FxdAstRtrmtRevnCurrencyRole", "FxdAstRevnDetnDeprArea",
    "FixedAssetRetirementType", "AstRtrmtAmtInTransCrcy", "FxdAstRetirementTransCrcy", "FxdAstRetirementRatioInPercent", "FixedAssetYearOfAcqnCode",
    "DocumentReferenceID", "AccountingDocumentHeaderText", "FxdAstRtrmtQuantityInBaseUnit", "BaseUnitSAPCode", "BaseUnitISOCode", "AccountingDocumentType",
    "TradingPartner", "AssignmentReference", "DocumentItemText", "PartnerCompanyCode", "PartnerMasterFixedAsset", "PartnerFixedAsset"];
  var REV = ["BusinessTransactionType", "CompanyCode", "MasterFixedAsset", "FixedAsset", "DocumentDate", "PostingDate", "AssetValueDate", "DebitCreditCode",
    "FixedAssetYearOfAcqnCode", "DocumentReferenceID", "AccountingDocumentHeaderText", "FxdAstRevalAcqnAmtInFC", "FxdAstRevalCYrDeprAmtInFC",
    "FxdAstRevalPrYrDeprAmtInFC", "FxdAstRevalFuncnlCrcy", "AccountingDocumentType", "AssignmentReference", "DocumentItemText"];

  function request(process, kv, lineNo) {
    if (process === "CHANGE") {
      return { base: API.CHANGE, path: "FixedAsset(CompanyCode=" + q(kv.CompanyCode) + ",MasterFixedAsset=" + q(kv.MasterFixedAsset) + ",FixedAsset=" +
        q(kv.FixedAsset || "0") + ")/SAP__self.Change", body: changeBody(kv), ifMatch: true };
    }
    if (process === "CREATE") {
      return { base: API.CREATE, path: "FixedAsset/SAP__self." + (kv.MasterFixedAsset ? "CreateFixedAsset" : "CreateMasterFixedAsset"), body: createBody(kv) };
    }
    var keys = process === "RETIRE" ? RET : REV, b = pick(kv, keys, NUMS) || {};
    b.ReferenceDocumentItem = String(lineNo);
    b.FixedAsset = b.FixedAsset || "0";
    return { base: API[process], path: (process === "RETIRE" ? "FixedAssetRetirement" : "FixedAssetRevaluation") + "/SAP__self.Post", body: b };
  }

  // OData V4 numericSeverity: 1 success, 2 information, 3 warning, 4 error
  function sev(n) { return n >= 4 ? "E" : n === 3 ? "W" : n === 2 ? "I" : "S"; }
  async function post(process, kv, lineNo) {
    var rq = request(process, kv, lineNo);
    var r = await call(rq.base, "POST", rq.path, rq.body, rq.ifMatch ? { "If-Match": "*" } : null);
    if (r.ok) {
      var j = r.json || {}, doc = "";
      if (process === "CREATE") { doc = (j.MasterFixedAsset || "") + "-" + (j.FixedAsset || "0"); }
      else if (process === "CHANGE") { doc = "Changed"; }
      else {
        var v = j.value ? j.value[0] : j;
        doc = (v && v.AccountingDocument) || "Posted";
      }
      var w = [];
      var sm = (j.value ? (j.value[0] || {}) : j).SAP__Messages || [];
      sm.forEach(function (m) { w.push({ t: sev(m.numericSeverity), id: m.code, text: m.message }); });
      var hm = r.headers.get("sap-messages");
      if (hm) { try { JSON.parse(hm).forEach(function (m) { w.push({ t: sev(m.numericSeverity), id: m.code, text: m.message }); }); } catch (e) { /* ignore */ } }
      // the journal entry number is only in SAP's message text (AA/374, FAA_POST/092, FAA_MD/202)
      w.forEach(function (m) {
        var mm = /(?:document no\.|Journal entry)\s*(?:\d{4}\s+)?(\d{8,10})(?:-(\d{4}))?/i.exec(m.text || "");
        if (mm && process !== "CREATE") { doc = mm[1].replace(/^0+/, "") + (mm[2] ? "/" + mm[2] : ""); }
      });
      w.unshift({ t: "S", id: "", text: process === "CHANGE" ? "Asset changed in SAP" + (doc !== "Changed" ? " - journal entry " + doc : "") :
        process === "CREATE" ? "Asset " + doc + " created" : "Posted - journal entry " + doc });
      return { ok: true, doc: doc, msgs: w, request: rq };
    }
    return { ok: false, msgs: errText(r.json), request: rq, status: r.status };
  }

  return { svc: svc, post: post, request: request, call: call, API: API };
});
