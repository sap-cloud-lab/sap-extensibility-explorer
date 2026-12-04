# S/4HANA pull configuration DEMO_PLN_HUB

App: **Manage Financial Plan Data Jobs – for SAP Analytics Cloud Integration** (IAM app SAC_INT_PULL_TRAN).
Run app: **Schedule Financial Plan Data Jobs for SAP Analytics Cloud Integration** (F7902, job catalog SAP_FINS_INT_SAC_S4).

## Tenant ID for Financial Plan Data

| Tenant ID | Communication arrangement | Scenario | Communication system |
|---|---|---|---|
| `<TENANT>` (e.g. PLNSAC) | `<ARRANGEMENT>` | SAP_COM_0087 | `<SAC system>` (host = SAC tenant, OAuth 2.0 client credentials from SAC App Integration) |

## Configuration ID

| Field | Value |
|---|---|
| Configuration ID | DEMO_PLN_HUB |
| Description | Planning demo – approved plan from SAC hub |
| Active | X |
| Delta mode | off (full load) |
| Target type | ACDOCP |
| Tenant | `<TENANT>` |
| Provider | PLN_DEMO_HUB (picked from the value help; the provider ID is the SAC model ID) |
| Package size | 50,000 |

## Mapping

| S/4HANA field | In scope | Mapping type | Source field | Fixed value |
|---|---|---|---|---|
| GLACCOUNT | X | Field mapping | PLN_GL | |
| COSTCENTER | X | Field mapping | PLN_CC | |
| WBSELEMENT | X | Field mapping | PLN_WBS | |
| FISCALYEARPERIOD | X | Field mapping | Date | |
| AMOUNTINTRANSACTIONCURRENCY | – | Field mapping | AMOUNT | |
| COMPANYCODE | X | Fixed value | | `<company code>` (2000 in the demo) |
| PLANNINGCATEGORY | X | Fixed value | | `<plan category>` (PLN in the demo) |
| TRANSACTIONCURRENCY | – | Fixed value | | AUD |
| BUDGETPERIOD | X | Fixed value | | `<budget period>` (2027 in the demo) |

"In scope" = the field is part of the delete scope of a full load. Amount and currency are never in scope.

Optional rows for a public-sector build: FUND, GRANTID, FUNCTIONALAREA (not derived from the
WBS by the import — map them), BUDGETPROCESS (from the optional classification dimension),
BUDGETINGTYPE, SPONSOREDCLASS, SPONSOREDPROGRAM. PROFITCENTER and SEGMENT are derived from the
cost centre / WBS — do not map them.

## Filter Settings

| Source field | Option | Low |
|---|---|---|
| Version | Equal | public.Approved |

## Fiscal period

The SAC Date (`YYYYMM`, calendar) is converted with the company code's fiscal year variant.
For a July–June fiscal year, `202607` lands in fiscal year 2027 period 001. If the import
error "Period … doesn't exist in fiscal year variant" appears, the source sends a period
code instead of a date: add a `PPPYYYY` text property to the Date / period dimension and map
FISCALYEARPERIOD with **Attribute Mapping** to that property.

## Run results in the demo

| Run | Result |
|---|---|
| Test run | Finished, test mode on, filter Version = public.Approved, full load, 48 records read, simulation successful |
| Live run | Finished, plan data posted successfully, 48 records, 4 seconds |
| Display Financial Plan Data | PLN, budget period 2027, 12 × 110,000.00 on 61100100 and 12 × 60,833.33 on 65200000 |
