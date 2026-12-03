# Asset Mass Retirement — RAP developer accelerator

**Lane:** Developer extensibility · **Product:** SAP S/4HANA Cloud Public Edition · **Posts through:** `API_FIXEDASSETRETIREMENT` → `FixedAssetRetirement/SAP__self.Post`

**Demo:** [`demo-04-asset-mass-retirement.mp4`](../../assets/working-examples/rap-apps/demo-04-asset-mass-retirement.mp4) (35 seconds) · **Code:** [`source/mass-processing-of-assets`](source/mass-processing-of-assets) · **Shared platform and rebuild runbook:** [mass-processing-of-assets.md](mass-processing-of-assets.md)

---

## 1. Executive summary

Disposals, write-offs and scrapping come in batches — an auction, a fleet replacement, a stocktake write-off. Posting each retirement in the standard app is slow, and batch alternatives usually mean a CSV, an SFTP drop and a CPI flow that finance cannot see into.

Asset Mass Retirement takes the list of assets, checks each one, then posts every retirement through SAP's released retirement API. The journal entry number comes back on each line.

| What the business gets | How |
|---|---|
| Many retirements from one file | One line per asset retirement |
| With or without revenue | RA20 (with revenue) or RA21 (without revenue) per line |
| Complete or partial | Type 1 complete; partial by amount, percentage or quantity |
| No double postings | The same asset twice in one file is refused; retired assets are refused |
| Journal entry per line | Read from SAP's success message and stored on the line |

## 2. Checks (`ZCL_CFA_AMP_CHECK`)

- Asset exists, is capitalised, and is not already retired; not repeated in the file.
- Posting date given; document date and asset value date default to the posting date; value date not before capitalisation.
- Transaction type must be a retirement (RA20 / RA21).
- Give only one of amount, percentage or quantity; percentage above 0 and at most 100; type 1 (complete) takes none of them.
- RA20 needs a positive revenue amount (currency and revenue type default from the company code); RA21 must not carry revenue.
- Header text, item text (50) and reference (16) lengths.

## 3. Key code

```javascript
var b = pick(kv, RET, NUMS) || {};      // BusinessTransactionType, CompanyCode, MasterFixedAsset, PostingDate, ...
b.ReferenceDocumentItem = String(lineNo);
b.FixedAsset = b.FixedAsset || "0";
// POST /sap/opu/odata4/sap/api_fixedassetretirement/srvd_a2x/sap/fixedassetretirement/0001/
//      FixedAssetRetirement/SAP__self.Post
```

## 4. When to choose it

- Periodic disposals and write-offs in batches.
- When finance must see, correct and re-post failures themselves instead of reading CPI monitoring.

## 5. Test script

| # | Test | Expected |
|---|---|---|
| 1 | RA21, type 1, capitalised asset | Posted, journal entry on the line |
| 2 | RA20 with revenue | Posted with revenue split |
| 3 | RA20 without revenue | Error before posting |
| 4 | Same asset twice | Second line refused |
| 5 | Already retired asset | Error before posting |
| 6 | Partial 50% | Posted; asset keeps the remaining 50% |

## 6. Customer-specific rule to review

The reference build requires a revenue amount on RA20 because that customer keys the original acquisition cost so their reporting gets the cost and depreciation split. Adjust the RA20 message and rule in `ZCL_CFA_AMP_CHECK` to the new customer's policy.

## 7. Known limits

- Inter-company transfers and retirements by transfer use other transaction types and are not in scope.
- Posting periods must be open; SAP's period message appears on the line otherwise.
