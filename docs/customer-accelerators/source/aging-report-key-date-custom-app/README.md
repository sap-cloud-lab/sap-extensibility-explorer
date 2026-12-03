# AP Aging with a Selectable Key Date — Technical Design and Implementation Guide

This page holds the full design, build steps, object definitions, access checks, test script and support notes for an Accounts Payable aging report that ages open items at any key date the user enters. It is written so the report can be rebuilt at another customer without further input.

Prepared Date: 2026-12-04
System Context: SAP S/4HANA Cloud Public Edition 2608, key user (in-app) extensibility — embedded analytics
Primary Solution Objects: Custom Analytical Query `YY1_APFLEXIBLEAGING`, report app `AP Aging (Key Date)` (IAM app `YY1_<id>_AQWG`), Custom Catalog Extensions on `SAP_FIN_BC_AP_ANALYTICS_PC` and `SAP_FIN_BC_AP_ANALYTIC_AU_PC`
Source Files: [`source/aging-report-key-date-custom-app`](https://github.com/sap-cloud-lab/sap-extensibility-explorer/tree/main/docs/customer-accelerators/source/aging-report-key-date-custom-app) — query definition, report app settings, catalog extensions, transport manifest and three read-only check scripts (Appendix A)
Demo: [`demo.mp4`](../../../../assets/working-examples/aging-report-key-date-custom-app/demo.mp4)

# 1. Executive Summary

Finance teams age their payables at month end, at audit dates and when they reconcile the AP sub-ledger to the general ledger. Those dates are almost always in the past. SAP's delivered aging apps for Accounts Payable — Aging Report for Accounts Payable (F4401) and Aging Analysis (F1733) — age open items **as at today** only. The key date in SAP's query `C_APFLEXIBLEAGING` is a date *function* (`P_DateFunction`) that resolves to the current date, so a user cannot ask "what did the aging look like on 30 June?".

This accelerator delivers that with key user tools only:

1. **A Custom Analytical Query** (`YY1_APFLEXIBLEAGING`) on the same SAP aging data source, with the key date exposed as a mandatory, user-entered date parameter (`P_KEYDATE`). Everything else — the 11 dimensions, the 3 measures, the aging grid width and count, display currency and exchange rate type — is identical to SAP's query, so the logic is SAP's.
2. **A report app** created in Manage KPIs and Reports (report type *Multidimensional Web Dynpro Report*). This generates an IAM app of type *WebDynpro Grid App* (`YY1_<id>_AQWG`) and a launchpad target. The IAM app is what grants business users access to the query.
3. **Custom Catalog Extensions** that add the report app to the same AP analytics business catalogs that already carry F4401 and F1733, so every role that has the standard aging apps gets the new tile, with no role changes.
4. **Three read-only check scripts** that prove the key date is open, that every catalog and role holds the app, and that a given user can launch it.

There is no custom code, no BTP service and no change to SAP objects. The demo shows the same open items aged at 31 May and then re-aged at 30 June.

The most important lesson behind this accelerator is in Section 5: a **custom link tile** that points at the query (`#AnalyticQuery-analyze?bsa_query=…`) looks like it works, because key users and administrators can open any custom query — but business users get no access. The report must be published as a report app and put into the catalogs.

![Architecture](../../aging-report-key-date-custom-app_tdd_assets/architecture.png)

# 2. Business Requirement

| Business requirement | Status | How it is met |
|---|---|---|
| Age AP open items at any past or future key date | Delivered | `P_KEYDATE` is a mandatory input on the query; SAP's aging logic computes days overdue / days to due as at that date |
| Same figures as SAP's aging for today's date | Delivered | Same data source, dimensions, measures and grid parameters as `C_APFLEXIBLEAGING`; test AGE-001 reconciles |
| Configurable buckets (e.g. 30/60/90) | Delivered | Width of Aging Grid and Number of Aging Grid are inputs (default 30 and 4) |
| Report in the company's reporting currency | Delivered | Display Currency and Exchange Rate Type are inputs with a default |
| Drill by company code, supplier, G/L account, special G/L | Delivered | All 11 dimensions available as free characteristics in the grid |
| Every user who has the standard aging apps can open it | Delivered | Report app added to the same business catalogs; roles inherit it |
| No custom code, transportable, upgrade-safe | Delivered | Key user objects in a software collection |
| Excel export for month-end packs | Delivered | Standard Export of the multidimensional grid |
| Use on a phone | Not delivered | The multidimensional grid is offered for desktop and tablet only (Section 15) |

# 3. Scope and Assumptions

In scope:
- Accounts Payable open items (vendor/supplier line items) in all company codes the user is authorised for.
- One query, one report app, catalog extensions for the AP analytics catalogs, and access checks.
- Retiring an earlier custom link tile, if the customer has one (Section 13, step 9).

Out of scope:
- Accounts Receivable. The same pattern works with SAP's AR aging query, but it is a separate build and test.
- Changes to business roles. Roles are not touched; access comes through the SAP catalogs the roles already hold.
- Production changes outside the customer's normal transport approval.

Assumptions:
- The tenant is SAP S/4HANA Cloud Public Edition with the AP analytics scope active, so `C_APFLEXIBLEAGING`, F4401 and F1733 exist.
- The implementer has the key user roles for Custom Analytical Queries, Manage KPIs and Reports, Custom Catalog Extensions and Export/Import Software Collection, and read access to Maintain Business Roles (for script 02).
- The legacy Custom Analytical Queries app can still create or copy a query with a user-entered key date in the customer's tenant, or SAP has enabled it (Section 15).
- Data access in the report is restricted by the users' existing company code authorisation, as for the standard apps.

# 4. Standard SAP Analysis

| SAP app / object | What it offers | Why it does not meet the requirement |
|---|---|---|
| F4401 Aging Report for Accounts Payable | Aging buckets per supplier and company code | Ages at today's date only |
| F1733 Aging Analysis (query `C_APFLEXIBLEAGING`) | Multidimensional aging with grid width and count, currency, exchange rate type | Key date parameter is `P_DateFunction`, a date function that resolves to the current date; no free date entry |
| Analyze KPI Details (C_F5240) from the AP overview | Drill from KPI tiles | Same query, same key-date behaviour |
| Custom Analytical Queries — current app | Build a query on the aging data source | The key-date parameter is hidden and always takes today's date, so the new app cannot rebuild the requirement |
| Custom link tile (Custom Tiles app) to `#AnalyticQuery-analyze?bsa_query=<query>` | A launchpad tile that opens a custom query | Business users have no authorisation for a custom query reached this way; only key users and administrators can open it |

Evidence read from the reference tenant's OData metadata (script 01):

| Parameter | `C_APFLEXIBLEAGING` (SAP) | `YY1_APFLEXIBLEAGING` (accelerator) |
|---|---|---|
| Key date | `P_DateFunction` (mandatory, date function) | `P_KeyDate` (mandatory, Edm.DateTime, user input) |
| Width of aging grid | `P_AgingGridMeasureInDays` | same |
| Number of aging grid | `P_NumberOfAgingGridColumns` | same |
| Display currency | `P_DisplayCurrency` | same |
| Exchange rate type | `P_ExchangeRateType` | same |
| Dimensions / measures | 11 / 3 | identical 11 / 3 |

# 5. Architecture and Design Decisions

The diagram at the top of this page shows the flow: SAP's aging data source → custom query with an open key date → report app (Web Dynpro grid) → custom catalog extensions on the AP analytics catalogs → existing business roles → finance users.

| # | Decision | Reason | Alternatives rejected |
|---|---|---|---|
| D1 | Copy SAP's aging query and open only the key date | Reuses SAP's aging logic and buckets exactly; nothing to maintain except one parameter | Custom CDS cube with own aging logic — re-implements net-due-date arithmetic, more to test and maintain |
| D2 | Publish through Manage KPIs and Reports as a *Multidimensional Web Dynpro Report* | Generates the IAM app (`_AQWG`) that authorises business users for the query, plus a launch target | Custom link tile — opens only for key users/administrators (see below) |
| D3 | Add the app to SAP's AP analytics catalogs via Custom Catalog Extensions | Everyone who has F4401/F1733 gets the new report with no role maintenance; follows the standard app automatically when roles change | New custom catalog + role changes — more work and roles drift apart over time |
| D4 | Keep all five parameters as inputs with defaults | Users can change grid and currency per run; key date has no default so it is always a conscious choice | Hard-coded buckets — would need a new query for each bucket set |
| D5 | Keep the query free of fixed filters | One query serves every company code; authorisation already limits data | Company-code-specific queries — multiply objects |
| D6 | Run read-only checks after every import | Access problems show up only for business users, not for the key users who test | Testing only with a key user — the original failure was missed exactly this way |

**Why the custom link tile fails.** A tile created in the Custom Tiles app that points at `#AnalyticQuery-analyze?bsa_query=2CYY1_…` launches SAP's generic query viewer (Web Dynpro `FPM_BICS_OVP`). Whether the query then runs depends on the user's authorisation for that specific custom query. Key users and administrators are authorised for all custom queries, so the tile works for the people who build and test it. Business users are authorised only through an IAM app that names the query — which is exactly what the Manage KPIs and Reports report app creates. Adding the generic Query Browser catalog to business roles does not fix it.

# 6. Object Inventory

| # | Object | Type | Created in | Purpose |
|---|---|---|---|---|
| 1 | `YY1_APFLEXIBLEAGING` | Custom Analytical Query | Custom Analytical Queries (legacy) | SAP aging logic with `P_KEYDATE` as user input |
| 2 | `YY1_APFLEXIBLEAGING_CDS` | OData service (generated) | generated on publish of 1 | Read by the grid; read by script 01 |
| 3 | `2CYY1_<id>` | Technical query ID (generated) | generated on publish of 1 | Data source of the report; `bsa_query` value |
| 4 | `AP Aging (Key Date)` | Analytical report (Multidimensional Web Dynpro Report) | Manage KPIs and Reports | Publishes the query as an app |
| 5 | `YY1_<timestamp>_AQWG` | IAM app, type WebDynpro Grid App (generated) | generated by 4 | Grants business users access to the query |
| 6 | Target mapping `AnalyticQuery-analyze` with `bsa_query=2CYY1_<id>` | Launchpad target (generated) | generated by 4 | Opens the grid for this query |
| 7 | Extension of `SAP_FIN_BC_AP_ANALYTICS_PC` | Custom Catalog Extension | Custom Catalog Extensions | Puts app 5 into the AP analytics catalog |
| 8 | Extension of `SAP_FIN_BC_AP_ANALYTIC_AU_PC` | Custom Catalog Extension | Custom Catalog Extensions | Same, for the country AP analytics catalog (if used) |
| 9 | Software collection version(s) | Transport | Export Software Collection | Moves 1, 4, 7, 8 to test and production |

# 7. Data Model

The query adds no tables and no fields. It reads SAP's AP flexible aging data source — the one behind `C_APFLEXIBLEAGING` — and returns:

**Parameters** (entity `YY1_APFLEXIBLEAGINGParameters`, all mandatory)

| Parameter | EDM type | Label | Reference default |
|---|---|---|---|
| `P_KeyDate` | Edm.DateTime | P_KEYDATE | none |
| `P_AgingGridMeasureInDays` | Edm.Int64 | Width of Aging Grid | 30 |
| `P_NumberOfAgingGridColumns` | Edm.Int64 | Number of Aging Grid | 4 |
| `P_DisplayCurrency` | Edm.String(5) | Display Currency | customer reporting currency |
| `P_ExchangeRateType` | Edm.String(4) | Exchange Rate Type | M |

**Dimensions** (entity `YY1_APFLEXIBLEAGINGResult`): Company Code, Supplier, Supplier Acct Group, G/L Account, Chart of Accounts, Special G/L, Document Status, Transaction Currency, Display Currency, Exchange Rate Type, Aging Grid — with descriptions where SAP provides them.

**Measures**: Amount in Displ.Crcy (`AmountInDisplayCurrency_E`), Not Overdue Amount (`TotalNotOvrdAmtInDspCrcy`), Overdue Amount (`TotalOverdueAmtInDspCrcy_E`), all in the display currency.

The full export is in [`query/YY1_APFLEXIBLEAGING.metadata-export.json`](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/query/YY1_APFLEXIBLEAGING.metadata-export.json).

# 8. Logic

All calculation is SAP's. For each open AP item the data source compares the net due date with the key date:

- **Days = net due date − key date.** Negative means overdue at the key date; positive means not yet due.
- **Aging Grid** groups the days into 2 × *Number of Aging Grid* ranges of *Width of Aging Grid* days. With 30 and 4 the rows are: `01. < -90`, `02. -90 - -61`, `03. -60 - -31`, `04. -30 - 0` (overdue) and `05. 1 - 30`, `06. 31 - 60`, `07. 61 - 90`, `08. > 90` (not yet due).
- **Overdue Amount** sums items with negative days; **Not Overdue Amount** sums the rest; **Amount in Displ.Crcy** is the total.
- Amounts are translated into the display currency with the chosen exchange rate type at the key date.
- Because the key date drives both the open-item selection and the day count, changing the key date re-ages the same items. In the demo (test data) the 31 May run shows 300,000.00 in `02. -90 - -61` and 6,200.00 in `03. -60 - -31`; at 30 June the 300,000.00 has moved into `01. < -90` and the 6,200.00 into `02.`, one bucket older, exactly 30 days later.

# 9. Front End

The report opens in SAP's multidimensional grid (Web Dynpro `FPM_BICS_OVP`):

| Area | What the user sees / does |
|---|---|
| Variant bar | Saved variants (e.g. a personal "month end" variant with rows = Aging Grid) |
| Prompts | P_KEYDATE (mandatory), Width of Aging Grid, Number of Aging Grid, Display Currency, Exchange Rate Type; **Go** runs the query |
| Dimensions panel | Add Aging Grid, Supplier, Company Code etc. to rows or columns |
| Grid | Amount, Not Overdue, Overdue per row; totals; sort; filter |
| Tabs | Graphical Display (chart), Query Information (shows the filter values used, including P_KEYDATE), Downloads |
| Export | Export to spreadsheet from the grid toolbar |

Date entry follows the user's date format in Settings (the demo user has MM/DD/YYYY).

# 10. Authorisation and Launchpad

- Access to the data is the user's existing AP authorisation (company code); the report adds no new restriction or relaxation.
- Access to the **app** comes from IAM app `YY1_<id>_AQWG` being in a business catalog of one of the user's roles. This accelerator places it in `SAP_FIN_BC_AP_ANALYTICS_PC` and, if the customer uses it, `SAP_FIN_BC_AP_ANALYTIC_AU_PC` — the catalogs that already carry F4401 and F1733.
- Every role that contains those catalogs gets the app automatically after the extension is published. Restricted (derived) roles inherit it from their master role.
- If a role has the catalog but the app shows as inactive in Maintain Business Roles, activate it there; script 02 lists these roles.
- Tile: title **AP Aging (Key Date)**, subtitle as the customer's convention for custom apps. Users find it in the AP analytics group and through launchpad search.

# 11. Values to Change for a New Customer

| Where | Reference value | Change to |
|---|---|---|
| Query name | `YY1_APFLEXIBLEAGING` | Any `YY1_` name, customer-neutral |
| Query description (report header) | Aging Analysis Smart Business App | e.g. AP Aging Analysis with Key Date |
| Default Display Currency | reporting currency of the reference build | The customer's group/reporting currency — set it explicitly; otherwise the default can come through as a different currency in the target tenant |
| Default Exchange Rate Type | M | The rate type finance uses for reporting |
| Grid defaults | 30 days × 4 | The customer's buckets (e.g. 30 × 4, or 15 × 6) |
| Report title / Fiori ID | AP Aging (Key Date) / `YY1_AP_AGING_KEYDATE` | Customer naming |
| Catalogs | `SAP_FIN_BC_AP_ANALYTICS_PC`, `SAP_FIN_BC_AP_ANALYTIC_AU_PC` | Output of script 02 (every catalog that holds F4401/F1733) plus any country catalog the AP roles use |
| Scripts 02 and 03 | `REPORT_APP_ID`, `TECHNICAL_QUERY_ID`, `EXTRA_CATALOGS` | The customer's generated IDs and catalogs |
| Software collection | the collection that already holds the query | Customer's collection naming |

# 12. Step-by-Step Implementation for a New Customer

**Prepare (development tenant)**
1. Confirm with finance: key dates they need (month end, audit), bucket width and count, reporting currency, exchange rate type, whether a country AP analytics catalog is in use.
2. Run F4401 or F1733 for today and save the totals (baseline for AGE-001).
3. Run `scripts/02-catalog-and-role-access-check.js` with `REPORT_APP_ID` left as the placeholder to list the catalogs and roles that hold the standard aging apps.

**Build the query**
4. Open *Custom Analytical Queries* (legacy app). Create query `YY1_APFLEXIBLEAGING` on the AP flexible aging data source (the one used by `C_APFLEXIBLEAGING`). If the tenant offers copying SAP's aging query, copy it instead.
5. On *Parameters*, set Key Date to **ready for input, mandatory, no default**; keep Width of Aging Grid (30), Number of Aging Grid (4), Display Currency (customer currency) and Exchange Rate Type (M) as inputs with defaults. Use [`query/YY1_APFLEXIBLEAGING.query-definition.md`](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/query/YY1_APFLEXIBLEAGING.query-definition.md) as the build sheet.
6. Add all 11 dimensions as free characteristics and the 3 measures to columns. Save and **Publish**. Run script 01: `customHasKeyDateInput: true`, `sameDimensions: true`, `sameMeasures: true`.

**Publish as a report app**
7. Open *Manage KPIs and Reports* (`#AnalyticObject-manage`) → *Multidimensional Reports* → *Create*. Title *AP Aging (Key Date)*, report type *Multidimensional Web Dynpro Report*, data source = the query (`2CYY1_…`). Save and activate. Note the generated app ID ending `_AQWG` and the technical query ID.

**Put it in the catalogs**
8. Open *Custom Catalog Extensions* (`#CustomCatalogExtension-maintain`), search the new app, *Add* the catalogs from step 3 (`SAP_FIN_BC_AP_ANALYTICS_PC`, and `SAP_FIN_BC_AP_ANALYTIC_AU_PC` if used), then *Publish*. Publishing takes about 15–25 minutes; wait for status *Published*.
9. If the customer has an earlier custom link tile for aging, select its catalog entries and use **Remove** (not Revoke), then Publish.

**Check**
10. Run scripts 02 and 03 with the new IDs: `catalogGaps: []`, `roleGaps: []`, `found: true`. Sign out and in first if script 03 says false.
11. Run the test script (Section 14) with a key user, then with a business user who has only finance roles.

**Transport**
12. Export the software collection (Section 13) and import it into test. Repeat steps 10–11 in test with a business tester. Then import into production under the customer's change approval. Users sign out and in (or clear the launchpad cache) after the import.

# 13. Transport

| Version | Items | Notes |
|---|---|---|
| 1 | Query `YY1_APFLEXIBLEAGING`; report `AP Aging (Key Date)`; catalog extension(s) for the `_AQWG` app | All in the collection that holds the query |
| 2 (optional) | Deleted catalog extensions of the old link tile | Only after the old tile was removed with Remove |

- An item that depends on an object in another collection must be added to that collection. A new collection fails with "Item … has dependencies to collection …".
- A catalog extension must be **Published** before export. A **Revoked** entry stays *Unpublished* and blocks the export ("Publish custom catalog extension … before transporting"); **Remove** deletes it and exports as a deletion.
- *Add Missing Items* may not list the report; use *Add Items* and search by the app ID.
- Full manifest: [`transport/software-collection-manifest.md`](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/transport/software-collection-manifest.md).

Rollback: remove the catalog extensions (Remove → Publish → export the deletion). The query and report can stay inactive for comparison. Users fall back to F4401/F1733.

# 14. Test Script

| Test ID | Scenario | Steps | Expected result |
|---|---|---|---|
| AGE-001 | Today's date reconciles | Key date = today, same currency and rate type as F1733 | Totals equal F1733 / F4401 baseline |
| AGE-002 | Past month end | Key date = last month end, rows = Aging Grid | Items aged as at that date; finance confirms against the month-end AP pack |
| AGE-003 | Re-age | Change key date to the next month end, Go | Same items move to older buckets; items paid in between drop out |
| AGE-004 | Buckets | Width 15, Number 6 | 12 ranges of 15 days |
| AGE-005 | Currency | Display currency = a second currency | Amounts translated with the chosen rate type |
| AGE-006 | Key date blank | Clear P_KEYDATE, Go | Message "P_KEYDATE is a required field"; nothing runs |
| AGE-007 | Business user access | Business user with only finance roles opens the tile | Report opens and runs (the old link tile failed here) |
| AGE-008 | No access | User without an AP analytics role | No tile; app not found in search |
| AGE-009 | Access checks | Scripts 01, 02, 03 in each tenant | `customHasKeyDateInput: true`; `catalogGaps: []`, `roleGaps: []`; `found: true` |
| AGE-010 | Export | Export to spreadsheet | File holds the grid as displayed |
| AGE-011 | After an SAP upgrade | Repeat AGE-001 and AGE-002 | Same results |

Reference results (development tenant, 4 Dec 2026): script 01 — custom query exposes `P_KeyDate`, SAP query `P_DateFunction`, dimensions and measures identical; script 02 — app in both AP analytics catalogs, 26 roles carry them, all with the app active, no gaps; script 03 — one launch target, type WDA, desktop and tablet; AGE-002/003 — shown in the demo (31 May → 30 June).

# 15. Known Limits and SAP Escalations

| Limit | Impact | Position / workaround |
|---|---|---|
| Legacy *Custom Analytical Queries* creation is being withdrawn (from release 2602, SAP KBA 3718160); the current app hides the key-date parameter of the aging data source and always uses today | A new customer may not be able to create the query with an open key date | Check in the customer's development tenant first. If the legacy app is not available, raise an SAP incident asking for the key date of the AP aging data source to be enabled as user input in the current Custom Analytical Queries app (or for F1733 to accept a key date), quoting this business case. An existing query keeps working and can still be published, extended to catalogs and transported. |
| Web Dynpro grid is desktop and tablet only | Not usable on a phone | Use on a laptop or tablet; mobile users keep F4401 for today's aging |
| Parameter label shows `P_KEYDATE` | Slightly technical label | Relabel in the query if the app allows; otherwise explain in training |
| Date format follows user settings | Users with MM/DD/YYYY can type the wrong day/month | Use the calendar help, or set the date format in user settings |
| Display currency default can differ between tenants | Users see a currency they did not expect | Set the default explicitly in the query (Section 11) and check after import |
| Custom link tiles do not authorise business users | Report opens for key users only | Always publish through Manage KPIs and Reports (Section 5) |

# 16. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Report opens for the key user but a business user gets an authorisation error or empty screen | Business user reaches the query through a custom link tile, not through the `_AQWG` app | Publish the report app and add it to the catalogs; remove the link tile |
| Tile missing after import | Catalog extension not yet published in the target tenant, or old launchpad cache | Check status Published in Custom Catalog Extensions; sign out and in; run script 03 |
| Script 02 shows `catalogGaps` | App not added to every catalog that holds F4401/F1733 | Add the catalog in Custom Catalog Extensions and Publish |
| Script 02 shows `roleGaps` | App inactive in a role (often a copy of a master role) | Activate the app in Maintain Business Roles, or adjust the master role |
| Export fails "Publish custom catalog extension … before transporting" | Entry was Revoked | Use Remove, Publish, export again |
| Export fails "Item … has dependencies to collection …" | Query is in another collection | Add the report and extensions to that collection |
| "P_KEYDATE is a required field" | Key date empty | Enter a date |
| Typed date not accepted | Date format (e.g. MM/DD/YYYY) | Use the format shown in the field or the calendar help |
| Totals differ from F4401 at today | Different display currency, exchange rate type, or filters | Run both with the same currency, rate type and company codes |
| Script 01 returns HTTP 403/404 | Query not published, or name differs | Publish the query; set the name in the script |

# Appendix A — Source File Index

| File | What it holds | Link |
|---|---|---|
| `README.md` | This design page | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/README.md) |
| `query/YY1_APFLEXIBLEAGING.query-definition.md` | Build sheet for the Custom Analytical Query | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/query/YY1_APFLEXIBLEAGING.query-definition.md) |
| `query/YY1_APFLEXIBLEAGING.metadata-export.json` | Read-only export of parameters, dimensions and measures, with the comparison to SAP's query | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/query/YY1_APFLEXIBLEAGING.metadata-export.json) |
| `app/report-app-settings.json` | Manage KPIs and Reports settings and the generated launch target | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/app/report-app-settings.json) |
| `app/catalog-extensions.csv` | Catalogs to add the app to, and the old link tile to remove | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/app/catalog-extensions.csv) |
| `transport/software-collection-manifest.md` | Collection versions, rules and post-import checks | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/transport/software-collection-manifest.md) |
| `scripts/01-query-keydate-check.js` | Proves the key date is a user input and the query matches SAP's | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/scripts/01-query-keydate-check.js) |
| `scripts/02-catalog-and-role-access-check.js` | Catalogs and roles that hold the standard aging apps vs the new app | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/scripts/02-catalog-and-role-access-check.js) |
| `scripts/03-launch-target-check.js` | Whether the signed-in user can launch the report | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/customer-accelerators/source/aging-report-key-date-custom-app/scripts/03-launch-target-check.js) |

The scripts are read only. Paste them into the browser console on any launchpad page of the tenant (F12 → Console), after setting the values at the top.

# Appendix B — Demo

[`demo.mp4`](../../../../assets/working-examples/aging-report-key-date-custom-app/demo.mp4) — launchpad search → report prompts → key date 31 May → aging grid → key date 30 June, same items re-aged. Recorded in a development tenant with test data; tenant, user and customer labels are masked.

![Demo poster](../../../../assets/working-examples/aging-report-key-date-custom-app/poster.jpg)
