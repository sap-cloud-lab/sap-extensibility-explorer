# Asset Mass Create — RAP developer accelerator

**Lane:** Developer extensibility · **Product:** SAP S/4HANA Cloud Public Edition · **Posts through:** `API_FIXEDASSET` → `FixedAsset/SAP__self.CreateMasterFixedAsset` (new main asset) or `CreateFixedAsset` (sub-number)

**Demo:** [`demo-03-asset-mass-create.mp4`](../../assets/working-examples/rap-apps/demo-03-asset-mass-create.mp4) (53 seconds) · **Code:** [`source/mass-processing-of-assets`](source/mass-processing-of-assets) · **Shared platform and rebuild runbook:** [mass-processing-of-assets.md](mass-processing-of-assets.md)

---

## 1. Executive summary

New projects, fleet purchases and data migrations create assets in bulk. Public Edition creates assets one at a time in Manage Fixed Assets, or through a migration object that is not meant for day-to-day use.

Asset Mass Create takes an Excel file of new assets, checks each line, then creates them in SAP through the released asset API: a **new main asset** when the line has no asset number, or a **sub-number** under an existing main asset when it has one. The new asset number is written back on each line.

| What the business gets | How |
|---|---|
| Many assets from one file | One line per asset; template has only the fields chosen |
| Main assets and sub-numbers in one file | Blank asset number → new main asset; filled → new sub-number |
| Correct master data first time | Class, description, cost centre, plant, location and dates checked before sending |
| Traceable result | Asset number and SAP's messages on every line |

## 2. Screens

1. Start screen → **Mass Create** tile.
2. **Download Template** — choose the fields (class, description, inventory number, account assignment, capitalisation and depreciation fields); required fields are marked.
3. **Upload** the file → line editor.
4. **Save and Simulate** — checks below.
5. **Create in SAP** — each line becomes an asset; status *Created* with `asset-subnumber`.

## 3. Checks (`ZCL_CFA_AMP_CHECK`)

- Company code exists; **asset class** given and exists; **description** given.
- If a main asset number is given, it must exist (otherwise: leave it blank to create a new main asset).
- Dates and numbers valid; cost centre and profit centre valid on the date; plant, location, functional area, segment, WBS, supplier, country, currency exist.

## 4. Key code

```javascript
function createBody(kv) {
  var b = { CompanyCode: kv.CompanyCode };
  if (kv.MasterFixedAsset) { b.MasterFixedAsset = kv.MasterFixedAsset; } else { b.AssetClass = kv.AssetClass; }
  b.AssetIsForPostCapitalization = bool(kv.AssetIsForPostCapitalization);
  var g = pick(kv, GEN, NUMS); if (g) { b._General = g; }
  var a = pick(kv, ACC, NUMS); if (a) { b._AccountAssignment = a; }
  // ledger 0L capitalisation date and area-01 valuation / time-based depreciation terms
  ...
  return b;
}
// path: FixedAsset/SAP__self.CreateMasterFixedAsset  or  FixedAsset/SAP__self.CreateFixedAsset
```

## 5. When to choose it

- Project or fleet go-lives creating tens to hundreds of assets at once.
- Sub-number creation for components under existing main assets.
- Ongoing bulk creation by finance users (not one-off migration, which stays in the Migration Cockpit).

## 6. Test script

| # | Test | Expected |
|---|---|---|
| 1 | Line with class and description, no asset number | Created: new main asset number |
| 2 | Line with an existing main asset | Created: new sub-number under it |
| 3 | Line with a main asset that does not exist | Error before sending |
| 4 | Line without class | Error: asset class is missing |
| 5 | Invalid cost centre for the date | Error before sending |

## 7. Known limits

- The asset class's screen layout decides which fields are required or allowed; SAP's messages appear on the line when a field is refused.
- Acquisition values are not posted by this scenario; capitalise through the normal acquisition process.
