# Check in S/4HANA after the live pull

App **Financial Plan Data** (Display Financial Plan Data):

1. Filters: Planning Category = `<PLN>`, Company Code = `<2000>`, Fiscal Year of Ledger = 2026 and 2027, Budget Period = `<2027>`, G/L = the planned accounts.
2. Rows: G/L Account, Budget Period, Fiscal Year Period.
3. Compare to the SAC Approved version by G/L and month. The demo expects 12 × 110,000.00 (61100100) and 12 × 60,833.33 (65200000) = 2,050,000.00.
4. Re-run the live job without changes: totals must not double (full load replaces what this configuration posted).
5. To undo a wrong load: **Delete Financial Plan Data – with Timestamp** (F4074) with the job's timestamp, then fix SAC and re-run.
