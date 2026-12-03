# Mass Processing of Assets — shared platform (Change, Create, Retirement, Revaluation)

**Lane:** Developer extensibility (ABAP Cloud, RAP, SAPUI5) · **Product:** SAP S/4HANA Cloud Public Edition · **Status:** built and tested in the reference development tenant, transport open

**Code:** [`source/mass-processing-of-assets`](source/mass-processing-of-assets) — 19 ABAP objects in `abap/`, the SAPUI5 front end in `webapp/`, the object list in [`OBJECTS.md`](source/mass-processing-of-assets/OBJECTS.md).

One app, four scenarios. Each scenario has its own tile and its own page on the Explorer:

| Scenario | SAP API it posts through | Explorer page |
|---|---|---|
| Asset Mass Change | `API_FIXEDASSET` → `FixedAsset(...)/Change` | [asset-mass-change.md](asset-mass-change.md) |
| Asset Mass Create | `API_FIXEDASSET` → `CreateMasterFixedAsset` / `CreateFixedAsset` | [asset-mass-create.md](asset-mass-create.md) |
| Asset Mass Retirement | `API_FIXEDASSETRETIREMENT` → `FixedAssetRetirement/Post` | [asset-mass-retirement.md](asset-mass-retirement.md) |
| Asset Mass Revaluation | `API_FIXEDASSETREVALUATION` → `FixedAssetRevaluation/Post` | [asset-mass-revaluation.md](asset-mass-revaluation.md) |

---

## 1. Why one platform

SAP S/4HANA Cloud Public Edition has no Mass Change for asset master data and no general mass upload for retirements and revaluations that a finance user can run, check and correct before posting. The usual answers are a CPI / SFTP pipeline or a side-by-side BTP app, both of which need integration users, monitoring and a second team to support them.

This platform keeps everything on-stack:

- one RAP business object stores every upload, line and message;
- one check class (`ZCL_CFA_AMP_CHECK`) validates each line against released CDS views before anything is sent;
- the browser posts each line through SAP's **released A2X OData APIs** as the logged-in user, so SAP's own checks, authorisations and change documents apply;
- the result (journal entry or asset number, and SAP's messages) is written back to the line.

## 2. Flow

```
Start screen (KPI tiles: lines waiting, errors, posted, per scenario)
   │
   ├─ Download Asset Data (Change only): pick assets + fields → prefilled Excel
   ├─ Download Template (all): only the fields chosen, required ones marked
   ▼
Upload .xlsx ──► UploadRun + UploadLine (RAP, ZR_CFA_AMPRUN)
   ▼
Save and Simulate ──► action simulate → ZCL_CFA_AMP_CHECK=>run
   │   dates, numbers, company code, asset exists / not duplicated, class,
   │   cost centre / profit centre valid on the date, plant, location,
   │   functional area, segment, WBS, supplier, country, currency,
   │   scenario rules (see each scenario page)
   ▼
Lines: Ready / Error / Changed-Posted / Failed  (edit in place, add or delete lines)
   ▼
Change in SAP / Post ──► browser → A2X API per line (CSRF token, If-Match *)
   ▼
action recordResult ──► status, document number, SAP messages on the line
```

## 3. Architecture

| Layer | Objects |
|---|---|
| Tables | `ZCFA_AMP_RUN` (upload), `ZCFA_AMP_ITM` (line; payload stored as key/value text), `ZCFA_AMP_MSG` (messages) |
| Interface views | `ZR_CFA_AMPRUN`, `ZR_CFA_AMPITEM`, `ZR_CFA_AMPMSG` |
| Projection views | `ZC_CFA_AMPRUN`, `ZC_CFA_AMPITEM`, `ZC_CFA_AMPMSG` |
| Helper views | `ZI_CFA_AMP_VH` (one value-help entity, `Kind` = BUKRS, ANLKL, ANLN1, KOSTL, PRCTR, WERKS, STORT, FKBER), `ZI_CFA_AMP_ASSETDL` (asset data download with key-date parameter) |
| Action parameter | `ZD_CFA_AMP_RESULT` (Status, ResultDocument, Messages) |
| Behaviour | `ZR_CFA_AMPRUN` / `ZC_CFA_AMPRUN`, class `ZBP_R_CFA_AMPRUN` — actions `simulate`, `recount`, `recordResult`; determinations `setRunId`, `resetStatus` |
| Checks | `ZCL_CFA_AMP_CHECK` (798 lines) |
| Service | `ZUI_CFA_AMP` (definition), `ZUI_CFA_AMP_O4` (binding, OData V4 UI) |
| Front end | BSP `ZCFA_AMP` (SAPUI5 freestyle): `ext/Api.js` (services and SAP APIs), `ext/Fields.js` (field catalogue per scenario), `ext/Xlsx.js`, `ext/Messages.js`, `ext/controller/Main.controller.js` |
| Launchpad | 5 app descriptors (`ZCFA_AMP_UI5R`, `ZCFA_AMP_2…5_UI5R`), IAM apps `ZCFA_AMP_EXT`, `…_CRT_EXT`, `…_RET_EXT`, `…_REV_EXT`, catalogs `ZCFA_AMP_BC_0001`–`0004` |

## 4. Posting code (front end, `ext/Api.js`)

```javascript
var API = {
  CHANGE: "/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/",
  CREATE: "/sap/opu/odata4/sap/api_fixedasset/srvd_a2x/sap/fixedasset/0001/",
  RETIRE: "/sap/opu/odata4/sap/api_fixedassetretirement/srvd_a2x/sap/fixedassetretirement/0001/",
  REVAL:  "/sap/opu/odata4/sap/api_fixedassetrevaluation/srvd_a2x/sap/fixedassetrevaluation/0001/"
};

function request(process, kv, lineNo) {
  if (process === "CHANGE") {
    return { base: API.CHANGE, path: "FixedAsset(CompanyCode=" + q(kv.CompanyCode) + ",MasterFixedAsset=" +
      q(kv.MasterFixedAsset) + ",FixedAsset=" + q(kv.FixedAsset || "0") + ")/SAP__self.Change",
      body: changeBody(kv), ifMatch: true };
  }
  if (process === "CREATE") {
    return { base: API.CREATE, path: "FixedAsset/SAP__self." +
      (kv.MasterFixedAsset ? "CreateFixedAsset" : "CreateMasterFixedAsset"), body: createBody(kv) };
  }
  var b = pick(kv, process === "RETIRE" ? RET : REV, NUMS) || {};
  b.ReferenceDocumentItem = String(lineNo);
  b.FixedAsset = b.FixedAsset || "0";
  return { base: API[process], path: (process === "RETIRE" ? "FixedAssetRetirement" : "FixedAssetRevaluation") +
    "/SAP__self.Post", body: b };
}
```

The journal entry number is read from SAP's success message (AA/374, FAA_POST/092, FAA_MD/202) and stored on the line.

## 5. Values to change for a new customer

| Where | Reference value | Change to |
|---|---|---|
| `ext/Fields.js` | default company code `2000` | the customer's main company code |
| `ext/Api.js` | ledger `0L`, depreciation area `01` | the customer's leading ledger and book depreciation area |
| `ext/Fields.js` | field catalogue and default template columns | add or hide fields the customer uses (custom fields need the API's extension) |
| Asset class layouts | some layouts block fields (e.g. functional area on assets under construction) | check the screen layout rules for each asset class in scope |
| Namespace | `Z…CFA_AMP…` | the customer's prefix |

## 6. Rebuild runbook for a new tenant

1. **Prerequisites.** Developer user, package, open transport. Fixed asset scope items active. Confirm the four A2X services exist in the tenant (`API_FIXEDASSET`, `API_FIXEDASSETRETIREMENT`, `API_FIXEDASSETREVALUATION`).
2. **Tables** `ZCFA_AMP_RUN`, `_ITM`, `_MSG`. Activate.
3. **Views** `ZI_CFA_AMP_VH`, `ZI_CFA_AMP_ASSETDL`, `ZD_CFA_AMP_RESULT`, then `ZR_` and `ZC_` views. Activate.
4. **Behaviour** `ZR_CFA_AMPRUN`, `ZC_CFA_AMPRUN`, class `ZBP_R_CFA_AMPRUN`; then `ZCL_CFA_AMP_CHECK`. Activate together.
5. **Service** `ZUI_CFA_AMP` and binding `ZUI_CFA_AMP_O4` (OData V4 – UI). Publish.
6. **Front end** — deploy `webapp/` as BSP `ZCFA_AMP`; bump `applicationVersion` each deploy.
7. **Launchpad** — one app descriptor per tile (start screen plus 4 scenarios, using the URL parameter for the scenario); one IAM app per scenario that includes the app's own service **and** the SAP asset API service the scenario posts through, so the user's business role authorises the call; one catalog per scenario; add to the asset accountant's business role.
8. **Smoke test** each scenario with its test script, then release the transport.

## 7. Known limits

- Posting is line by line from the browser; keep files to a few hundred lines per upload for a responsive session.
- Asset class screen layouts still apply: a field the layout hides or locks is refused by SAP (for example functional area on assets under construction, message FAA_MD/503).
- SAP refuses derived fields even when unchanged (profit centre derived from cost centre), so Change sends only the fields that differ from the downloaded value.
