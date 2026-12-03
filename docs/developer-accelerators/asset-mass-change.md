# Asset Mass Change — RAP developer accelerator

**Lane:** Developer extensibility · **Product:** SAP S/4HANA Cloud Public Edition · **Posts through:** `API_FIXEDASSET` → `FixedAsset(...)/SAP__self.Change`

**Demo:** [`demo-02-asset-mass-change.mp4`](../../assets/working-examples/rap-apps/demo-02-asset-mass-change.mp4) (85 seconds) · **Code:** [`source/mass-processing-of-assets`](source/mass-processing-of-assets) · **Shared platform and rebuild runbook:** [mass-processing-of-assets.md](mass-processing-of-assets.md)

---

## 1. Executive summary

Finance teams regularly need to change many asset masters at once: a cost-centre restructure, a new functional area, a location move, new inventory numbers, a useful-life change. Public Edition has no mass change for asset master data, so the work is done one asset at a time in Manage Fixed Assets.

Asset Mass Change lets the asset accountant select the assets, pick only the fields to change, download them prefilled into Excel, change the values, upload, check, and send every change to SAP in one go — with SAP's own messages back on each line.

| What the business gets | How |
|---|---|
| Change hundreds of assets from one file | Download Asset Data prefills the file with today's values for the selected assets |
| Only the chosen fields are touched | The field picker drives the file; the app sends only values that differ from SAP |
| Time-dependent changes done properly | Account assignment and depreciation terms take a Valid From date; the app decides whether it is a new period or an update of an existing one |
| No surprises at posting | Save and Simulate checks every value against released CDS views first |
| Proof of what changed | Each line keeps its status, SAP's messages and any journal entry SAP posted |

## 2. Screens

1. **Start screen** — four KPI tiles (lines waiting, errors, posted) and every upload across scenarios.
2. **Download Asset Data** — select assets by company code, asset range, class, cost centre, profit centre, plant, location, functional area; choose the key date and the fields to change (grouped General, Inventory, Origin, Account assignment, Capitalisation, Depreciation dates, Depreciation terms). Optional *Functional area fix*: lists assets whose functional area differs from their cost centre's.
3. **Upload** — the file becomes an upload with one line per asset.
4. **Line editor (full screen)** — All / Errors / Ready / Changed filters; edit any cell; add or delete lines; *Download Unposted Lines*.
5. **Save and Simulate** — server checks (below). Lines turn *Ready* or *Error*.
6. **Change in SAP** — each ready line is sent to SAP; status *Changed*, with SAP's messages.

## 3. Checks before anything is sent (`ZCL_CFA_AMP_CHECK`)

- Company code exists; asset and sub-number exist on the key date; asset not retired.
- Dates are real dates (dd/mm/yyyy); numbers are numbers.
- *Nothing to change* warning when every value already matches SAP.
- **Account assignment** (cost centre, profit centre, plant, location, functional area, WBS, segment, fund, grant …): *Account Assignment Valid From* is mandatory, may not be in the past; an existing start date updates that period (action `02`), a new date creates a new period (action `01`); warning if before capitalisation.
- **Depreciation terms** (key, useful life, …): *Depreciation Valid From* mandatory and not back-dated; area defaults to `01`; error if the asset has no terms in area 01.
- Cost centre and profit centre valid on the date; plant, location, functional area, segment, WBS, supplier, country and currency exist.

## 4. Key code

Only changed fields are sent — SAP refuses derived fields such as profit centre even when the value is unchanged:

```javascript
function onlyChanged(kv) {
  var before = kv.__before || {}, out = {};
  Object.keys(kv).forEach(function (k) {
    if (k === "__before") { return; }
    if (["CompanyCode", "MasterFixedAsset", "FixedAsset", "AssgmtValidFrom", "AssgmtAction",
         "DeprValidFrom", "DeprAction", "AssetDepreciationArea", "Ledger"].indexOf(k) >= 0 ||
        !same(before[k], kv[k])) { out[k] = kv[k]; }
  });
  return out;
}
// account assignment goes as a time-dependent period
if (a) { a.ValidityStartDate = kv.AssgmtValidFrom; a.FixedAssetObjectActionCode = kv.AssgmtAction || "02";
         b._AccountAssignment = [a]; }
```

## 5. When to choose it

- Recurring master-data clean-ups (cost-centre or functional-area realignment, location moves, inventory numbers).
- Changes that must be time-dependent and auditable, not overwritten.
- When a CPI or BTP mass-change pipeline is too heavy to build and support.

## 6. Test script

| # | Test | Expected |
|---|---|---|
| 1 | Download 5 assets with Cost Center and Functional Area | File prefilled with today's values |
| 2 | Change cost centre, no Valid From | Error: Valid From is mandatory |
| 3 | Valid From in the past | Error: back-dating not allowed |
| 4 | Valid From = 1st of next period | Info: new period from that date; line Ready |
| 5 | Change in SAP | Line Changed; Manage Fixed Assets shows the new period |
| 6 | Line with no changes | Warning: nothing to change |

## 7. Known limits

- Asset class screen layouts still apply. Assets under construction in the reference tenant lock functional area (SAP message FAA_MD/503), so those lines fail in SAP with that message.
- Change is not back-dated by design; past periods are changed only through SAP's standard app.
