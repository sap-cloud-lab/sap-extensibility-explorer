# Software collection manifest — AP Aging with a key date

Key user objects move from development to test to production in a software
collection (Export Software Collection `#SoftwareCollection-export`, Import
Collection `#SoftwareCollection-import`).

## Version 1 — build

| # | Item type (as shown in the collection) | Item | Note |
|---|---|---|---|
| 1 | Custom Analytical Query | `YY1_APFLEXIBLEAGING` | skip if it already sits in another collection that has been imported |
| 2 | Analytical report / app (from Manage KPIs and Reports) | `AP Aging (Key Date)` — `YY1_<timestamp>_AQWG` | depends on item 1 |
| 3 | Custom Catalog Extension | `YY1_<timestamp>_AQWG` in `SAP_FIN_BC_AP_ANALYTICS_PC` | must be **Published** before export |
| 4 | Custom Catalog Extension | `YY1_<timestamp>_AQWG` in `SAP_FIN_BC_AP_ANALYTIC_AU_PC` | only if used |

Rule: an item that depends on an object already in another collection has to go
into that collection. If the query is in collection A, the report and the
catalog extensions go into collection A too. Starting a new collection fails
with "Item … has dependencies to collection …".

## Version 2 — retire an old custom link tile (only if one exists)

| # | Item | Status in the version |
|---|---|---|
| 1 | Catalog extension of the old link tile in each catalog | Deleted |

Use **Remove** in Custom Catalog Extensions. **Revoke** leaves the entry
"Unpublished", and the export then stops with "Publish custom catalog
extension … before transporting".

## After each import

- Custom Catalog Extensions in the target tenant: status Published (allow 15–25 minutes).
- Users sign out and back in, or clear the launchpad cache, before the tile appears.
- Run `scripts/02-catalog-and-role-access-check.js` and `scripts/03-launch-target-check.js` in the target tenant.
