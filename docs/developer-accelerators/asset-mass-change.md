# Asset Mass Change — Technical Design and Implementation Guide

This page holds the business detail, checks, posting logic, build steps, source code and test script for Asset Mass Change. It runs on the shared Mass Processing of Assets platform; the full platform design is repeated below so this page stands on its own.

Prepared Date: 2026-12-03
System Context: SAP S/4HANA Cloud Public Edition, ABAP Cloud developer extensibility (RAP) and SAPUI5
Posts Through: API_FIXEDASSET → `FixedAsset(CompanyCode,MasterFixedAsset,FixedAsset)/SAP__self.Change`
Primary Solution Objects: ZR_AMPRUN, ZCL_AMP_CHECK, ZUI_AMP_O4, BSP ZAMP
Source Code: [`source/mass-processing-of-assets`](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets)
Demo: [`demo-02-asset-mass-change.mp4`](../../assets/working-examples/rap-apps/demo-02-asset-mass-change.mp4) (85 seconds)

# 1. Executive Summary

Change many fixed asset masters from one Excel file — only the chosen fields — with time-dependent account assignment and depreciation terms handled as new periods or updates of existing periods.

Users upload an Excel file, the app checks every line on the server against SAP's released CDS views, and then posts each line through SAP's released API as the logged-in user. SAP's messages and the resulting document come back on every line; failed lines are corrected in the app and posted again.

# 2. How It Works for the User

1. Start screen → **Mass Change** tile.
2. **Download Asset Data** — select by company code, asset range, class, cost centre, profit centre, plant, location, functional area; choose the key date and the fields to change. Optional *Functional area fix* lists assets whose functional area differs from their cost centre's.
3. Change the values in Excel and upload — one line per asset.
4. **Save and Simulate** — server checks; lines turn *Ready* or *Error*.
5. Correct errors in the full-screen line editor (edit cells, add or delete lines).
6. **Change in SAP** — each ready line is sent to SAP; status *Changed* with SAP's messages.

# 3. Checks Before Anything Is Sent (`ZCL_AMP_CHECK`)

| Check | Rule |
|---|---|
| Keys | Company code exists; asset and sub-number exist on the key date; asset not retired |
| Values | Dates are real dates (dd/mm/yyyy); numbers are numbers |
| Nothing to change | Warning when every value already matches SAP |
| Account assignment (cost centre, profit centre, plant, location, functional area, WBS, segment, fund, grant …) | *Account Assignment Valid From* is mandatory and may not be in the past. An existing start date updates that period (action `02`); a new date creates a new period (action `01`); warning if before capitalisation |
| Depreciation terms (key, useful life …) | *Depreciation Valid From* mandatory, not back-dated; area defaults to `01`; error if the asset has no terms in area 01 |
| Master data | Cost centre and profit centre valid on the date; plant, location, functional area, segment, WBS, supplier, country and currency exist |

# 4. Posting Code

```javascript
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
```

# 5. Target Architecture and Design Decisions

![Architecture](tdd_assets/amp_architecture.png)

| Decision | Choice | Reason |
|---|---|---|
| One app or four | One app, four scenarios (tiles) | One data model, one check class, one support model |
| Where checks run | Server: `ZCL_AMP_CHECK` against released CDS views | Errors found before anything is sent; no SAP posting needed to validate |
| How postings are made | Browser calls SAP's released A2X OData V4 APIs as the logged-in user | SAP's own validation, authorisations and change documents; no communication user |
| Result tracking | Action `recordResult` writes status, document and SAP messages to the line | Audit trail and retry |
| Time-dependent data | Valid From per line; app decides new period (action 01) or update (02) | Matches SAP's time-dependent asset model |
| Only changed fields | The app compares with the downloaded values and sends only differences | SAP refuses derived fields even when unchanged |

# 6. Object Inventory and Purpose

| Object | Type | Purpose |
|---|---|---|
| `ZAMP_RUN` | Table | One row per upload: scenario, file, counts, fields used |
| `ZAMP_ITM` | Table | One row per line: keys, payload (field=value list), values before change, status, result document |
| `ZAMP_MSG` | Table | Messages per line (check and SAP) |
| `ZR_AMPRUN`, `ZR_AMPITEM`, `ZR_AMPMSG` | Interface views | Upload BO entities |
| `ZC_AMPRUN`, `ZC_AMPITEM`, `ZC_AMPMSG` | Projection views | Service-facing views |
| `ZI_AMP_VH` | View | One value-help entity: Kind = BUKRS, ANLKL, ANLN1, KOSTL, PRCTR, WERKS, STORT, FKBER |
| `ZI_AMP_ASSETDL` | View with parameter | Asset data on a key date for Download Asset Data and the checks |
| `ZD_AMP_RESULT` | Abstract entity | Parameter of `recordResult` |
| `ZR_AMPRUN` / `ZC_AMPRUN` (BDEF) | Behaviour | Actions simulate, recount, recordResult; determinations setRunId, resetStatus |
| `ZBP_R_AMPRUN` | Behaviour class | Action and determination logic |
| `ZCL_AMP_CHECK` | Class | All checks per scenario |
| `ZUI_AMP` / `ZUI_AMP_O4` | Service | OData V4 UI service |
| BSP `ZAMP` | SAPUI5 app | Start screen, scenario screens, line editor, Download Asset Data |
| `ZAMP_EXT`, `ZAMP_CRT_EXT`, `ZAMP_RET_EXT`, `ZAMP_REV_EXT` | IAM apps | One per scenario; each includes the app service and the SAP asset API it posts through |
| `ZAMP_BC_0001` – `0004` | Business catalogs | One per scenario |
| `ZAMP_UI5R`, `ZAMP_2…5_UI5R` | App descriptors | Start screen and the four scenario tiles |

# 7. Data Model

### ZAMP_ITM — Asset mass processing - line

| Key | Field | Type |
|---|---|---|
| key | `item_uuid` | `sysuuid_x16` |
|  | `run_uuid` | `sysuuid_x16` |
|  | `line_no` | `abap.int4` |
|  | `company_code` | `abap.char(4)` |
|  | `master_asset` | `abap.char(12)` |
|  | `sub_asset` | `abap.char(4)` |
|  | `asset_class` | `abap.char(8)` |
|  | `asset_text` | `abap.char(50)` |
|  | `status` | `abap.char(1)` |
|  | `msg_summary` | `abap.char(255)` |
|  | `payload` | `abap.string(0)` |
|  | `before_vals` | `abap.string(0)` |
|  | `result_doc` | `abap.char(40)` |
|  | `posted_by` | `abap.char(12)` |
|  | `posted_at` | `abap.utclong` |
|  | `created_by` | `abp_creation_user` |
|  | `created_at` | `abp_creation_tstmpl` |
|  | `last_changed_by` | `abp_lastchange_user` |
|  | `last_changed_at` | `abp_lastchange_tstmpl` |
|  | `local_last_changed_at` | `abp_locinst_lastchange_tstmpl` |

### ZAMP_MSG — Asset mass processing - messages

| Key | Field | Type |
|---|---|---|
| key | `msg_uuid` | `sysuuid_x16` |
|  | `run_uuid` | `sysuuid_x16` |
|  | `item_uuid` | `sysuuid_x16` |
|  | `line_no` | `abap.int4` |
|  | `source` | `abap.char(1)` |
|  | `severity` | `abap.char(1)` |
|  | `field_name` | `abap.char(40)` |
|  | `msgid` | `abap.char(20)` |
|  | `msgno` | `abap.char(3)` |
|  | `text` | `abap.char(255)` |
|  | `sort_no` | `abap.int4` |
|  | `created_at` | `abp_creation_tstmpl` |

### ZAMP_RUN — Asset mass processing - upload

| Key | Field | Type |
|---|---|---|
| key | `run_uuid` | `sysuuid_x16` |
|  | `process` | `abap.char(10)` |
|  | `run_id` | `abap.char(30)` |
|  | `file_name` | `abap.char(255)` |
|  | `mime_type` | `abap.char(128)` |
|  | `attachment` | `abap.rawstring(0)` |
|  | `status` | `abap.char(1)` |
|  | `total_lines` | `abap.int4` |
|  | `ok_lines` | `abap.int4` |
|  | `warning_lines` | `abap.int4` |
|  | `error_lines` | `abap.int4` |
|  | `posted_lines` | `abap.int4` |
|  | `failed_lines` | `abap.int4` |
|  | `fields_used` | `abap.string(0)` |
|  | `simulated_at` | `abap.utclong` |
|  | `created_by` | `abp_creation_user` |
|  | `created_at` | `abp_creation_tstmpl` |
|  | `last_changed_by` | `abp_lastchange_user` |
|  | `last_changed_at` | `abp_lastchange_tstmpl` |
|  | `local_last_changed_at` | `abp_locinst_lastchange_tstmpl` |


# 8. Behaviour Design

```abap
managed implementation in class zbp_r_amprun unique;
strict ( 2 );

define behavior for ZR_AmpRun alias Run
persistent table zamp_run
etag master LocalLastChangedAt
lock master
authorization master ( global )
{
  create;
  update;
  delete;
  association _Item { create; }

  field ( numbering : managed, readonly ) RunUuid;
  field ( readonly ) RunId, Status, StatusCriticality, StatusName, TotalLines, OkLines, WarningLines, ErrorLines,
                     PostedLines, FailedLines, SimulatedAt, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, LocalLastChangedAt;

  action simulate result [1] $self;
  action recount result [1] $self;

  determination setRunId on save { create; }

  mapping for zamp_run
  {
    RunUuid            = run_uuid;
    Process            = process;
    RunId              = run_id;
    FileName           = file_name;
    MimeType           = mime_type;
    Attachment         = attachment;
    Status             = status;
    TotalLines         = total_lines;
    OkLines            = ok_lines;
    WarningLines       = warning_lines;
    ErrorLines         = error_lines;
    PostedLines        = posted_lines;
    FailedLines        = failed_lines;
    FieldsUsed         = fields_used;
    SimulatedAt        = simulated_at;
    CreatedBy          = created_by;
    CreatedAt          = created_at;
    LastChangedBy      = last_changed_by;
    LastChangedAt      = last_changed_at;
    LocalLastChangedAt = local_last_changed_at;
  }
}

define behavior for ZR_AmpItem alias Item
persistent table zamp_itm
etag master LocalLastChangedAt
lock dependent by _Run
authorization dependent by _Run
{
  update;
  delete;
  association _Run;
  association _Message { create; }

  field ( numbering : managed, readonly ) ItemUuid;
  field ( readonly ) RunUuid, Status, StatusCriticality, StatusName, MessageSummary, BeforeValues, ResultDocument,
                     PostedBy, PostedAt, AssetText, AssetClass, CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, LocalLastChangedAt;

  action ( authorization : none ) recordResult parameter ZD_AMP_RESULT result [1] $self;

  determination resetStatus on modify { field Payload; }

  mapping for zamp_itm
  {
    ItemUuid           = item_uuid;
    RunUuid            = run_uuid;
    LineNumber         = line_no;
    CompanyCode        = company_code;
    MasterFixedAsset   = master_asset;
    FixedAsset         = sub_asset;
    AssetClass         = asset_class;
    AssetText          = asset_text;
    Status             = status;
    MessageSummary     = msg_summary;
    Payload            = payload;
    BeforeValues       = before_vals;
    ResultDocument     = result_doc;
    PostedBy           = posted_by;
    PostedAt           = posted_at;
    CreatedBy          = created_by;
    CreatedAt          = created_at;
    LastChangedBy      = last_changed_by;
    LastChangedAt      = last_changed_at;
    LocalLastChangedAt = local_last_changed_at;
  }
}

define behavior for ZR_AmpMsg alias Message
persistent table zamp_msg
lock dependent by _Run
authorization dependent by _Run
{
  delete;
  association _Item;
  association _Run;

  field ( numbering : managed, readonly ) MsgUuid;
  field ( readonly ) RunUuid, ItemUuid;

  mapping for zamp_msg
  {
    MsgUuid       = msg_uuid;
    RunUuid       = run_uuid;
    ItemUuid      = item_uuid;
    LineNumber    = line_no;
    Source        = source;
    Severity      = severity;
    FieldName     = field_name;
    MessageId     = msgid;
    MessageNumber = msgno;
    MessageText   = text;
    SortNo        = sort_no;
    CreatedAt     = created_at;
  }
}
```

# 9. Posting Code (front end, `webapp/ext/Api.js`)

```javascript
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
```

# 10. Front-End Design

| File | Purpose |
|---|---|
| `webapp/manifest.json` | App descriptor; semantic object `ZAssetMass`, actions manage / change / create / retire / revalue |
| `webapp/ext/view/Main.view.xml`, `ext/controller/Main.controller.js` | Start screen (KPI tiles), scenario upload screen, full-screen line editor, Download Asset Data |
| `webapp/ext/Fields.js` | Field catalogue per scenario: label, type, group, required, default template columns |
| `webapp/ext/Api.js` | Calls to the app service and to SAP's asset APIs; CSRF handling; result parsing |
| `webapp/ext/Xlsx.js` | Excel read and write in the browser |
| `webapp/ext/Messages.js` | Messages popup |
| `webapp/css/style.css` | Layout |

# 11. Values to Change for a New Customer

| Where | Reference value | Change to |
|---|---|---|
| `webapp/ext/Fields.js` | Default company code `2000` | Customer's main company code |
| `webapp/ext/Api.js`, `ZCL_AMP_CHECK` | Ledger `0L`, depreciation area `01` | Leading ledger and book depreciation area |
| `webapp/ext/Fields.js` | Field catalogue and default template | Fields the customer uses |
| `ZCL_AMP_CHECK` retirement rules | RA20 must carry revenue; RA21 without revenue | Customer's retirement policy |
| Asset class screen layouts | Some layouts lock fields (e.g. functional area on assets under construction) | Check each class in scope |
| Namespace | `Z…AMP…` | Customer prefix if required |

# 12. Step-by-Step Implementation for a New Customer

**Before you start:** developer user, ADT, an open transport; confirm the tenant has `API_FIXEDASSET`, `API_FIXEDASSETRETIREMENT` and `API_FIXEDASSETREVALUATION` (Display Communication Scenarios / Custom CDS view `I_…` not needed).

1. **Package.** Create `ZAMP` (or the customer's name) under the customer's software component.
2. **Tables.** Create `ZAMP_RUN`, `ZAMP_ITM`, `ZAMP_MSG` from `abap/*.tabl.astabl`; activate.
3. **Helper views.** Create `ZI_AMP_VH`, `ZI_AMP_ASSETDL` and abstract entity `ZD_AMP_RESULT`; activate.
4. **BO views.** Create `ZR_AMPRUN`, `ZR_AMPITEM`, `ZR_AMPMSG`, then `ZC_AMPRUN`, `ZC_AMPITEM`, `ZC_AMPMSG`; activate together.
5. **Behaviour.** Create BDEF `ZR_AMPRUN` (quick fix creates `ZBP_R_AMPRUN`), BDEF `ZC_AMPRUN`; create class `ZCL_AMP_CHECK` (global + locals); paste `ZBP_R_AMPRUN` sources; set ledger and area (Section 11); activate all together.
6. **Service.** Service definition `ZUI_AMP`, binding `ZUI_AMP_O4` (OData V4 – UI); publish.
7. **Front end.** Deploy `webapp/` as BSP `ZAMP` (Business Application Studio deploy, or PUT to `/sap/opu/odata/UI5/ABAP_REPOSITORY_SRV/Repositories('ZAMP')` with the zipped app); increase `applicationVersion` each deploy.
8. **Launchpad.** Five app descriptors (start screen and one per scenario, semantic object `ZAssetMass`, actions manage / change / create / retire / revalue).
9. **Authorisation.** One IAM app per scenario including service `ZUI_AMP_O4` **and** the SAP API service it posts through (Change and Create: `API_FIXEDASSET`; Retirement: `API_FIXEDASSETRETIREMENT`; Revaluation: `API_FIXEDASSETREVALUATION`); one business catalog per scenario; add to the asset accountant's role; publish locally.
10. **Test** each scenario with its test script; release the transport and import to test.

# 13. Operational Handover and Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Line fails with FAA_MD/503 | Asset class layout locks the field (e.g. functional area on assets under construction) | Exclude those classes or change the layout |
| Change returns success but nothing changed | Field not in the payload of the new period | Include every account-assignment field that changes (SAP KBA 3590714) |
| Retirement returns HTTP 201 | Normal since release 2508 | The app accepts 200 and 201 |
| 403 on posting | IAM app does not include the SAP API service | Add the API service to the scenario's IAM app |
| Profit centre refused | Derived field sent unchanged | The app sends only changed fields; re-download asset data |

# Appendix A — Source File Index

| File | Link |
|---|---|
| `OBJECTS.md` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/OBJECTS.md) |
| `abap/zamp_itm.tabl.astabl` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zamp_itm.tabl.astabl) |
| `abap/zamp_msg.tabl.astabl` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zamp_msg.tabl.astabl) |
| `abap/zamp_run.tabl.astabl` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zamp_run.tabl.astabl) |
| `abap/zbp_r_amprun.clas.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zbp_r_amprun.clas.abap) |
| `abap/zbp_r_amprun.clas.locals_imp.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zbp_r_amprun.clas.locals_imp.abap) |
| `abap/zc_ampitem.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zc_ampitem.ddls.asddls) |
| `abap/zc_ampmsg.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zc_ampmsg.ddls.asddls) |
| `abap/zc_amprun.bdef.abdef` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zc_amprun.bdef.abdef) |
| `abap/zc_amprun.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zc_amprun.ddls.asddls) |
| `abap/zcl_amp_check.clas.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zcl_amp_check.clas.abap) |
| `abap/zcl_amp_check.clas.locals_imp.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zcl_amp_check.clas.locals_imp.abap) |
| `abap/zd_amp_result.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zd_amp_result.ddls.asddls) |
| `abap/zi_amp_assetdl.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zi_amp_assetdl.ddls.asddls) |
| `abap/zi_amp_vh.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zi_amp_vh.ddls.asddls) |
| `abap/zr_ampitem.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zr_ampitem.ddls.asddls) |
| `abap/zr_ampmsg.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zr_ampmsg.ddls.asddls) |
| `abap/zr_amprun.bdef.abdef` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zr_amprun.bdef.abdef) |
| `abap/zr_amprun.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zr_amprun.ddls.asddls) |
| `abap/zui_amp.srvd.asrvd` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/abap/zui_amp.srvd.asrvd) |
| `webapp/Component.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/Component.js) |
| `webapp/css/style.css` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/css/style.css) |
| `webapp/ext/Api.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/ext/Api.js) |
| `webapp/ext/Fields.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/ext/Fields.js) |
| `webapp/ext/Messages.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/ext/Messages.js) |
| `webapp/ext/Xlsx.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/ext/Xlsx.js) |
| `webapp/ext/controller/Main.controller.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/ext/controller/Main.controller.js) |
| `webapp/ext/view/Main.view.xml` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/ext/view/Main.view.xml) |
| `webapp/i18n/i18n.properties` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/i18n/i18n.properties) |
| `webapp/index.html` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/index.html) |
| `webapp/manifest.json` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/mass-processing-of-assets/webapp/manifest.json) |


# Test Script — Asset Mass Change

| # | Test | Expected |
|---|---|---|
| 1 | Download 5 assets with cost centre and functional area | File prefilled with today's values |
| 2 | Change cost centre without Valid From | Error: Valid From is mandatory |
| 3 | Valid From in the past | Error: back-dating not allowed |
| 4 | Valid From = 1st of next period | Info: new period; line Ready |
| 5 | Change in SAP | Line Changed; new period in Manage Fixed Assets |
| 6 | Line with no changes | Warning: nothing to change |

# Known Limits — Asset Mass Change

Asset class screen layouts still apply (e.g. functional area on assets under construction fails with FAA_MD/503). Change is not back-dated by design.
