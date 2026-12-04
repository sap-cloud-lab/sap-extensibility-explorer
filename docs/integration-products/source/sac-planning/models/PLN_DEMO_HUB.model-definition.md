# PLN_DEMO_HUB — consolidation hub (planning model)

Description: Planning demo – consolidated operating and project plan
Type: Planning model (new model type, measure-based), currency AUD, no currency conversion.

## Dimensions

| Dimension | Type | Members (demo) | Purpose |
|---|---|---|---|
| Version | Version | public.Actual, public.Envelope, public.Draft, public.Approved | Version chain. Envelope and Approved are locked by data locking after load / approval. |
| Date | Date (planning) | 2026–2028, granularity Month, calendar year hierarchy | Month of the plan line. Mapped to FISCALYEARPERIOD in S/4HANA. |
| PLN_GL | Generic (account-like) | budget-relevant G/L accounts | Mapped to GLACCOUNT. |
| PLN_CC | Generic | cost centres + `#` | Mapped to COSTCENTER. |
| PLN_WBS | Generic | WBS elements + `#` | Mapped to WBSELEMENT. |
| PLN_SRC | Generic | TOPDOWN, PROJ, OPS (add STAFF, CONTRACTS as needed) | Which model or step wrote the line. Every data action owns exactly one member. |

## Measure

| Measure | Data type | Aggregation |
|---|---|---|
| AMOUNT | Decimal | SUM |

## Settings

- Planning enabled; Data Access Control off for the demo (turn it on for PLN_CC and PLN_WBS in a real build).
- Allow Export and API Access: **on** (needed for the S/4HANA pull over SAP_COM_0087).
- Date range must cover every month the data actions write (`202607`–`202706` needs 2027 in the range).
- Data locking: Envelope and Approved locked to planners; owner = planning administrator.

## Production design (generalised)

In a production build PLN_CC and PLN_WBS are imported from S/4HANA with attributes
(profit centre, functional area, fund, grant, company code) so stories can filter by them;
the hub holds one extra dimension `PLN_BP` (budget period) if more than one budget period is planned.
