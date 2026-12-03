# Upload templates

| File | Target model | Version | Notes |
|---|---|---|---|
| `01-envelope-upload.csv` | `PLN_DEMO_HUB` | Envelope (mapped as a default value in the import) | One annual amount per line, dated the first month of the fiscal year (`202607`). `#` = not assigned. |
| `02-project-plan-upload.csv` | `PLN_DEMO_PROJ` | Draft | Twelve monthly lines per G/L × WBS. The `Category` column is only needed on the very first load that creates the model (it creates the version with category Planning). |
| `03-master-data-cost-centres.csv` | `PLN_CC` dimension | — | Only if master data is not imported from S/4HANA. |
| `04-master-data-gl-budget-accounts.csv` | `PLN_GL` dimension | — | Budget-relevant G/L accounts only. |

Rules that save a failed import:

- Date is `YYYYMM` text; set the column type to **Date** with format `yyyyMM` in the transform step.
- Keep leading zeros by importing IDs as **text**, then convert to dimension.
- Amounts without thousands separators; decimal point `.`.
- Map the version with **Default Value** (not a column) once the model exists. A Version column only works when the model is first created from the file.
