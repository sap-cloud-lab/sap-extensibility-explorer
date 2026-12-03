# Asset Mass Revaluation — RAP developer accelerator

**Lane:** Developer extensibility · **Product:** SAP S/4HANA Cloud Public Edition · **Posts through:** `API_FIXEDASSETREVALUATION` → `FixedAssetRevaluation/SAP__self.Post`

**Demo:** [`demo-05-asset-mass-revaluation.mp4`](../../assets/working-examples/rap-apps/demo-05-asset-mass-revaluation.mp4) (40 seconds) · **Code:** [`source/mass-processing-of-assets`](source/mass-processing-of-assets) · **Shared platform and rebuild runbook:** [mass-processing-of-assets.md](mass-processing-of-assets.md)

---

## 1. Executive summary

Public-sector and asset-intensive organisations revalue whole asset classes (land, buildings, infrastructure) after a valuer's report. The result is a spreadsheet of hundreds of assets with acquisition-value and depreciation adjustments that must all post on the same date.

Asset Mass Revaluation uploads that spreadsheet, checks each line, and posts every revaluation through SAP's released revaluation API. Each line gets its journal entry number and SAP's messages.

| What the business gets | How |
|---|---|
| A valuer's report posted in one run | One line per asset |
| Up or down | Debit/credit S (cost up) or H (cost down) |
| Cost and depreciation together | Acquisition amount, current-year and prior-year depreciation amounts per line |
| Correct year handling | Prior-year depreciation requires year-of-acquisition code 2 |
| Journal entry per line | Stored on the line with SAP's messages |

## 2. Checks (`ZCL_CFA_AMP_CHECK`)

- Asset exists, is capitalised, not retired, not repeated in the file.
- Posting date given; document date and value date default; value date not before capitalisation.
- Debit/credit must be S or H; at least one revaluation amount on the line.
- Prior-year depreciation needs year of acquisition code 2.
- Text and reference lengths.

## 3. Key code

```javascript
var REV = ["BusinessTransactionType", "CompanyCode", "MasterFixedAsset", "FixedAsset", "DocumentDate", "PostingDate",
  "AssetValueDate", "DebitCreditCode", "FixedAssetYearOfAcqnCode", "DocumentReferenceID", "AccountingDocumentHeaderText",
  "FxdAstRevalAcqnAmtInFC", "FxdAstRevalCYrDeprAmtInFC", "FxdAstRevalPrYrDeprAmtInFC", "FxdAstRevalFuncnlCrcy",
  "AccountingDocumentType", "AssignmentReference", "DocumentItemText"];
var b = pick(kv, REV, NUMS) || {};
b.ReferenceDocumentItem = String(lineNo);
// POST .../api_fixedassetrevaluation/srvd_a2x/sap/fixedassetrevaluation/0001/FixedAssetRevaluation/SAP__self.Post
```

## 4. When to choose it

- Periodic fair-value revaluations of asset classes.
- Index or valuer adjustments that must post on one date with a full audit trail.

## 5. Test script

| # | Test | Expected |
|---|---|---|
| 1 | S, acquisition amount only | Posted; journal entry on the line |
| 2 | H with current-year depreciation | Posted |
| 3 | Prior-year depreciation without year code 2 | Error before posting |
| 4 | Debit/credit X | Error before posting |
| 5 | Line with no amounts | Error before posting |

## 6. Known limits

- Revaluation must be configured for the depreciation area and transaction type in the tenant; SAP's message appears on the line otherwise.
- The document type (`AccountingDocumentType`) is taken from the file or SAP's default for the transaction type.
