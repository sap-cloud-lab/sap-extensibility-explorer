# SAC Planning with S/4HANA Plan Data Integration — Technical Design and Implementation Guide

This page holds the full design, build steps, object definitions, data action scripts, S/4HANA pull configuration, test script and support notes for a budget planning solution in SAP Analytics Cloud (SAC) that loads a top-down envelope, collects bottom-up plans from several teams in their own models, consolidates them in one hub model, approves a version and sends it to SAP S/4HANA Cloud as financial plan data. It is written so the solution can be rebuilt at another customer without further input.

Prepared Date: 2026-12-04
System Context: SAP Analytics Cloud (planning, new model type) on SAP BTP + SAP S/4HANA Cloud Public Edition 2608, integration scenario SAP_COM_0087 (S/4HANA pulls plan data from SAC)
Primary Solution Objects: SAC models `PLN_DEMO_HUB` and `PLN_DEMO_PROJ`, data actions `PLN_DEMO_DA_SPREAD`, `PLN_DEMO_DA_PUSH_PROJ`, `PLN_DEMO_DA_APPROVE`, story `PLN_DEMO_STORY`; S/4HANA pull configuration `DEMO_PLN_HUB` (Manage Financial Plan Data Jobs) and jobs in Schedule Financial Plan Data Jobs (F7902)
Source Files: [`source/sac-planning`](https://github.com/sap-cloud-lab/sap-extensibility-explorer/tree/main/docs/integration-products/source/sac-planning) — model definitions, data action scripts, upload templates, pull mapping, story layout and check scripts (Appendix A)
Demo: [`demo.mp4`](../../../../assets/working-examples/sac-planning/demo.mp4)

# 1. Executive Summary

Most organisations that plan in SAP Analytics Cloud follow the same shape. A board or executive approves a **top-down envelope** per area. The teams who spend the money — project managers, operations managers, the people who own staff numbers and contracts — then build a **bottom-up** plan in detail. Finance brings the two together, compares them, signs off one version and loads it into the ERP so budget availability control, plan/actual reporting and commitments work against it.

The hard part is not any one step; it is keeping the steps from damaging each other. The most common failure in live SAC planning builds is a consolidation script that clears more than it owns — a project push that deletes the operating plan, or a re-run that doubles a line — and the damaged version is then sent to the ERP.

This accelerator is a reference design that avoids that by construction:

1. **One hub model** holds every plan line, tagged with a **source** dimension (`PLN_SRC` = TOPDOWN, PROJ, OPS …). Every data action owns exactly one source member and deletes and rewrites only that member.
2. **A fixed version chain** — Envelope → Draft → Approved. The envelope is loaded by file and locked. Teams work in Draft. On sign-off a data action copies Draft to Approved, which is locked.
3. **Bottom-up models** stay separate (one per team), so each team's input form, access and validation stay simple, and each pushes into the hub with its own two-step data action (clear own scope, cross-model copy).
4. **S/4HANA pulls only the Approved version** through the standard integration (SAP_COM_0087, *Manage Financial Plan Data Jobs* and *Schedule Financial Plan Data Jobs*), always as a test run first, then live. Full-load mode replaces what the same configuration posted before, so a re-run never doubles.

The demo builds this end to end in a test tenant with neutral demo objects: an envelope of 2,040,000 is loaded, spread to twelve months, the project team's plan is pushed in (600,000 on one WBS element), a cost-centre owner raises one line by 10,000, the result is approved, and S/4HANA posts 48 monthly plan lines (2,050,000) to plan category PLN with budget period 2027.

Plan-versus-actual reporting (balance sheet, profit and loss, cash flow) is a separate accelerator that reuses the same hub; it is listed as *coming next* in the Integration Products on BTP section.

**Overview.** Each team plans in its own model; push data actions copy every model into one consolidation model; versions move forward by copy (draft → locked → live); only the live budget version is sent to S/4HANA, and after the first send only the changes go.

![Overview — bottom-up copy design](../../sac-planning_tdd_assets/architecture-overview.png)

**Architecture.** One row per model, one column per budget phase. The consolidation model is the only model S/4HANA reads. The mid-year review starts from a copy of the live budget, and after approval only the difference goes to S/4HANA.

![Architecture — versions by model and budget phase](../../sac-planning_tdd_assets/architecture.svg)

# 2. Business Requirement

| Business requirement | Status | How it is met |
|---|---|---|
| Load the approved top-down envelope per cost centre / project | Delivered | File import into the hub, version Envelope, source TOPDOWN; locked after load |
| Spread an annual envelope to months | Delivered | `PLN_DEMO_DA_SPREAD` divides the annual amount over 12 months into Draft (even phasing; seasonal phasing is a variant, Section 8) |
| Each team plans bottom-up in its own form | Delivered | One planning model per team (projects in the demo; operations, staff and contracts follow the same pattern) |
| Combine project and operating plans into one plan | Delivered | Cross-model copy into the hub, tagged by source; each push clears only its own source |
| Compare envelope with bottom-up by area | Delivered | Story table: source × account × cost centre × WBS against Envelope / Draft / Approved |
| One approved version, protected from change | Delivered | `PLN_DEMO_DA_APPROVE` copies Draft to Approved; data locking on Approved |
| Send the approved plan to S/4HANA as financial plan data | Delivered | SAP_COM_0087 pull configuration, filter Version = Approved, plan category and budget period fixed |
| Re-sending must not double the ERP plan | Delivered | Full-load mode: the job replaces data it posted itself (tested by a second live run) |
| See the result in S/4HANA | Delivered | Financial Plan Data app, by G/L, budget period and fiscal period |
| In-year changes classified as supplement / return / transfer | Optional | `optional-PLN_DA_CLASSIFY_CHANGES.af` + BUDGETPROCESS mapping (Section 8.4) |
| Plan-vs-actual statements | Not in this accelerator | Separate accelerator (coming next) |

# 3. Scope and Assumptions

In scope: one fiscal year (July–June in the demo), one company code, one currency, one planning category, cost-centre and WBS plan lines on budget-relevant G/L accounts, file load of the envelope, one bottom-up model, consolidation, approval and the S/4HANA pull.

Assumptions:

- SAC tenant with planning licences and the new model type; the planner and administrator roles exist.
- S/4HANA Cloud Public Edition with plan data integration (scope items 1YB *Integration of SAP Analytics Cloud for Planning* / 1HB financial plan data); the plan category to load into exists and is enabled for import and deletion (*Maintain Category for Planning*).
- A business user in S/4HANA has the role containing business catalog SAP_FIN_BC_OH_PLN_PC (*Overhead Cost Accounting – Planning*), which holds both apps *Manage Financial Plan Data Jobs* (SAC_INT_PULL_TRAN) and *Schedule Financial Plan Data Jobs* (F7902_TRAN). A display-only role shows the app but raises "only authorizes you to display data".
- Master data (cost centres, WBS elements, G/L accounts) exists in S/4HANA and is either imported into SAC on a schedule or maintained from the same source.
- Out of scope: headcount and salary calculation logic, contract schedules, multi-currency, allocations, actuals import and reporting, workflow beyond SAC calendar tasks.

# 4. Standard SAP Analysis

| Option | What it does | Why it is or is not used |
|---|---|---|
| SAC planning models + data actions + stories | Planning UI, calculations, copy between models | **Used** — the planning engine |
| SAC → S/4HANA *export* (SAC export job to an S/4 OData service) | SAC pushes data out | Not used; the pull scenario is SAP's recommended route for financial plan data, runs and logs in S/4HANA, and supports test mode and full load |
| SAP_COM_0087 + *Manage Financial Plan Data Jobs* + *Schedule Financial Plan Data Jobs* (F7902) | S/4HANA reads an SAC model over OAuth and posts to ACDOCP | **Used** — mapping, filter, test run, full load, job log, external trigger variant |
| *Import Financial Plan Data* (file) | CSV upload into ACDOCP | Fallback only; no link to the SAC version |
| *Delete Financial Plan Data – with Timestamp* (F4074) | Reverses one load by timestamp | Used for recovery (Section 16) |
| *Financial Plan Data* (display) | Reports ACDOCP plan | Used to verify |
| API_FINANCIALPLANDATA_SRV | Plan data API | Not needed for the pull; useful for custom checks |
| SAP Datasphere | Data layer between SAC and S/4 | Optional; not required for this flow |

# 5. Architecture and Design Decisions

| # | Decision | Reason |
|---|---|---|
| D1 | One consolidation hub, separate bottom-up models | Teams get simple models with only their dimensions and access; finance gets one model to compare, approve and send |
| D2 | Source dimension `PLN_SRC` in the hub, one member per writer | Makes "clear only what you own" a one-line `MEMBERSET`; stories can show envelope vs bottom-up by source |
| D3 | Each push is two steps: Advanced Formulas DELETE on own source, then Cross-Model Copy | A copy alone never removes lines a team deleted; a delete without the source filter wipes other teams |
| D4 | Version chain Envelope → Draft → Approved; only Approved is sent | One controlled hand-over; Draft can change all day without touching the ERP |
| D5 | Envelope dated at the first month of the year, spread by data action | The board approves annual numbers; phasing is a planning decision that can change without reloading the envelope |
| D6 | S/4HANA pulls (SAP_COM_0087), full load, filter on Approved | Test mode, job log and replace-not-add behaviour in the ERP; no SAC export job to maintain |
| D7 | Company code, plan category, budget period fixed in the mapping; profit centre and segment not mapped | S/4 derives profit centre and segment from the cost centre / WBS. Budget period is **not** derived and must be sent; functional area is **not** derived on import and must be mapped if used |
| D8 | Starters in a story (or SAC calendar tasks) run the actions | Planners press buttons in order; administrators can schedule the same actions |

![Two-step push in the data action designer](../../sac-planning_tdd_assets/step-data-action-push.png)

# 6. Object Inventory

| Object | Type | Where | Purpose |
|---|---|---|---|
| PLN_DEMO_HUB | Planning model | SAC Modeler | Consolidation hub; the only model S/4 reads |
| PLN_DEMO_PROJ | Planning model | SAC Modeler | Bottom-up project plan |
| PLN_SRC | Dimension (hub only) | SAC | TOPDOWN, PROJ, OPS … |
| PLN_DEMO_DA_SPREAD | Data action (1 Advanced Formulas step) | SAC Data Actions | Envelope → monthly Draft for cost-centre lines |
| PLN_DEMO_DA_PUSH_PROJ | Data action (Advanced Formulas + Cross-Model Copy) | SAC Data Actions | Project model → hub as PROJ |
| PLN_DEMO_DA_APPROVE | Data action (1 Advanced Formulas step) | SAC Data Actions | Draft → Approved |
| PLN_DEMO_STORY | Canvas story with 3 Data Action Starters + table | SAC Stories | Planning cockpit |
| OAuth client "plan data pull" | App Integration client (client credentials) | SAC System › Administration › App Integration | Lets S/4HANA call the SAC data export service |
| Communication system / arrangement | SAP_COM_0087 | S/4HANA | Outbound OAuth to the SAC tenant |
| Tenant ID | Plan data tenant | Manage Financial Plan Data Jobs | Links the arrangement |
| DEMO_PLN_HUB | Configuration ID with mapping and filter | Manage Financial Plan Data Jobs | What to read and where to post |
| Pull jobs | Application jobs (test, live) | Schedule Financial Plan Data Jobs | Executes the import |

# 7. Data Model

Hub `PLN_DEMO_HUB` (full definition: `source/sac-planning/models/PLN_DEMO_HUB.model-definition.md`):

| Dimension | Type | Demo members | S/4HANA field |
|---|---|---|---|
| Version | Version | Actual, Envelope, Draft, Approved | filter only |
| Date | Date, month | 202607–202706 | FISCALYEARPERIOD (converted with the fiscal year variant) |
| PLN_GL | Generic | 61100100, 65200000 | GLACCOUNT |
| PLN_CC | Generic | 50202, # | COSTCENTER |
| PLN_WBS | Generic | 5.001117.02, # | WBSELEMENT |
| PLN_SRC | Generic | TOPDOWN, PROJ, OPS | not sent |
| AMOUNT | Measure, decimal, SUM | | AMOUNTINTRANSACTIONCURRENCY |

Bottom-up model `PLN_DEMO_PROJ`: the same dimensions without `PLN_SRC`.

Demo data (all values are demo values):

| Line | Version | G/L | Cost centre | WBS | Amount |
|---|---|---|---|---|---|
| Envelope 1 | Envelope | 61100100 | 50202 | # | 1,200,000 |
| Envelope 2 | Envelope | 65200000 | 50202 | # | 240,000 |
| Envelope 3 | Envelope | 65200000 | # | 5.001117.02 | 600,000 |
| Project plan | Draft (PLN_DEMO_PROJ) | 61100100 / 65200000 | # | 5.001117.02 | 10,000 / 40,000 per month |

# 8. Logic

## 8.1 Spread (PLN_DEMO_DA_SPREAD)

```
MEMBERSET [d/Measures] = "AMOUNT"
MEMBERSET [d/Date] = "202607" TO "202706"
MEMBERSET [d/PLN_SRC] = "TOPDOWN"
MEMBERSET [d/PLN_WBS] = "#"
DELETE()
DATA() = RESULTLOOKUP([d/Version] = "public.Envelope", [d/Date] = "202607") / 12
```

Run with target version Draft. Only cost-centre lines (`PLN_WBS = "#"`) are spread; the WBS envelope is the project team's target and comes back bottom-up. Variant: seasonal phasing — replace `/ 12` with `* RESULTLOOKUP([d/Version]="public.Phasing")` from a phasing version holding monthly weights that sum to 1.

## 8.2 Push (PLN_DEMO_DA_PUSH_PROJ)

Step 1 deletes `PLN_SRC = "PROJ"` for the year in the target version. Step 2 copies `PLN_DEMO_PROJ` (Version = Draft) into the hub, all common dimensions one to one, `PLN_SRC` default value PROJ. Repeat the pattern per bottom-up model with its own source member.

## 8.3 Approve (PLN_DEMO_DA_APPROVE)

Target version Approved: delete the year, then `DATA() = RESULTLOOKUP([d/Version] = "public.Draft")`. Deleting first means a line removed from Draft also disappears from Approved — and therefore from S/4HANA on the next full-load pull.

## 8.4 Optional — classify in-year changes

For public-sector budgeting, in-year changes must arrive in S/4 as supplements, returns and transfers, not as a new original budget. Add a process-type dimension (ENTR, SUPL, RETN, SEND, RECV) plus staging members KEYD / KEYT; planners key a change into KEYD (budget change) or KEYT (transfer) and `optional-PLN_DA_CLASSIFY_CHANGES.af` moves positive KEYD to SUPL, negative to RETN, negative KEYT to SEND and positive to RECV, then clears the staging members. Map that dimension to BUDGETPROCESS. Send only the **difference** at a mid-year review, not the whole year again into the original-budget type.

## 8.5 S/4HANA import

The pull reads Approved, converts the SAC Date (`YYYYMM`) with the company code's fiscal year variant (`202607` → fiscal year 2027 period 001 for a July–June year), applies the fixed values and posts to ACDOCP. Full-load mode deletes the in-scope data this configuration posted before and writes the new set.

# 9. Front End

![Planning story after approval](../../sac-planning_tdd_assets/step-story-approved.png)

Story `PLN_DEMO_STORY` (layout: `source/sac-planning/story/PLN_DEMO_STORY.layout.md`):

- **1 Spread envelope to Draft**, **2 Push project plan into hub**, **3 Approve – Draft to Approved** — Data Action Starters with a fixed target version and *Publish and fail if there are warnings*.
- One table: rows source, G/L, cost centre, WBS; columns Envelope, Draft, Approved. Planners type into Draft and publish.
- Production split: a planner page (Draft, input enabled, filtered to the user's areas) and an approver page (variance Envelope vs Draft, starter 3 only for approvers).

The SAC calendar (*Data Action Task*) can run the same actions on a schedule, for example every bottom-up push at 06:00 and 13:00 before the review meeting.

# 10. Authorisation and Launchpad

| Persona | SAC | S/4HANA |
|---|---|---|
| Planner | Planner role; data access to own cost centres / WBS in the bottom-up model; Draft write | none |
| Finance planning lead | Run spread and push; read hub | Financial Plan Data (display) |
| Approver | Run approve; Approved unlocked only for this role | none |
| Integration administrator | App Integration (OAuth client), model *Allow Export and API Access* | Communication management for SAP_COM_0087; role with SAP_FIN_BC_OH_PLN_PC (change) |

S/4 apps are found by launchpad search: *Manage Financial Plan Data Jobs – for SAP Analytics Cloud Integration* and *Schedule Financial Plan Data Jobs for SAP Analytics Cloud Integration*.

# 11. Values to Change for a New Customer

| Where | Demo value | Change to |
|---|---|---|
| Model and action names | PLN_DEMO_* | Customer naming standard |
| Fiscal year months | 202607–202706 in three scripts | Customer fiscal year |
| Date range of the hub | 2026–2028 | All planned years |
| Source members | TOPDOWN, PROJ, OPS | One per bottom-up model |
| G/L, cost centre, WBS members | 61100100, 65200000, 50202, 5.001117.02 | Imported master data |
| Company code (fixed value) | 2000 | Customer company code (or map a dimension) |
| Plan category (fixed value) | PLN | Customer plan category for budget / plan |
| Budget period (fixed value) | 2027 | Customer budget period, or a BP dimension |
| Currency | AUD | Company code currency |
| Tenant / arrangement / system | `<TENANT>`, `<ARRANGEMENT>` | Customer communication setup |
| Filter | Version = public.Approved | Same, or a dated approved version per cycle |

# 12. Step-by-Step Implementation for a New Customer

**SAC**

1. Create a folder for the planning content. Create `PLN_DEMO_HUB` from `templates/01-envelope-upload.csv` (Modeler › New Model › Start with data › File): convert PLN_GL to a dimension, set Version type *Version* (Category column on first load), Date type *Date* (`yyyyMM`), AMOUNT decimal; save; extend the Date range to all planned years.
2. Add `PLN_SRC` members TOPDOWN, PROJ, OPS (generate a dimension table from properties, then add members).
3. Model settings › Access and Privacy › tick *Allow Export and API Access*.
4. Create `PLN_DEMO_PROJ` from `templates/02-project-plan-upload.csv` the same way.
5. Import the envelope: Data Management › Import Data › File › map Version as a **default value** `public.Envelope`. Lock the Envelope version (data locking).
6. Create the three data actions from `source/sac-planning/data-actions/` (paste the advanced formulas; build the cross-model copy as documented). Validate and save each. Open and save again after any model change.
7. Create `PLN_DEMO_STORY` with the table and three starters (`story/PLN_DEMO_STORY.layout.md`).
8. App Integration › add an OAuth client (*API Access*, purpose *Data Export Service*, grant *Client Credentials*); note client ID, secret, token URL.

**S/4HANA**

9. Communication Systems: new system with host = SAC tenant, outbound user OAuth 2.0 (client ID/secret from step 8, token endpoint).
10. Communication Arrangements: new SAP_COM_0087 arrangement on that system; *Check Connection* must ping successfully.
11. Assign a role containing SAP_FIN_BC_OH_PLN_PC (change) to the integration user.
12. Manage Financial Plan Data Jobs: Tenant ID → new entry with the arrangement. Configuration ID → `DEMO_PLN_HUB`, Active, target ACDOCP, tenant, provider from the value help (the SAC models appear only if steps 3, 8–10 are right). Mapping and filter as in `s4-pull/DEMO_PLN_HUB.pull-configuration.md`. Save.
13. Schedule Financial Plan Data Jobs: create a job, configuration `DEMO_PLN_HUB`, **Test Run** ticked. Check the log (records read, simulation successful).
14. Create the live job (Test Run unticked). Check *Plan data posted successfully*.
15. Financial Plan Data: filter plan category, company code, fiscal years, budget period; compare to SAC Approved (`scripts/02-s4-plan-data-check.md`).

![S/4HANA pull mapping](../../sac-planning_tdd_assets/step-s4-mapping.png)

# 13. Transport

| Content | How it moves |
|---|---|
| SAC models, data actions, story (OAuth clients are not transported) | SAC **Content Network** / *Export* (Transport › Export) into a package; import in the next tenant; re-point connections. Data is not transported unless ticked — never transport plan data from test. |
| SAC data locking, calendar tasks, roles | Recreate per tenant (calendar tasks and locks are tenant-specific) |
| S/4 communication system / arrangement | Created per tenant (contains credentials) |
| S/4 pull configuration (tenant, configuration, mapping, filter) | Configuration via the app per tenant; record the settings from `s4-pull/` |
| S/4 jobs | Created per tenant; recurring schedule in production |

# 14. Test Script

| # | Test | Expected |
|---|---|---|
| PLN-001 | Import envelope file | 3 rows in Envelope, source TOPDOWN |
| PLN-002 | Run spread | Draft: 61100100/50202 = 100,000 × 12; 65200000/50202 = 20,000 × 12; WBS envelope not spread |
| PLN-003 | Run push project | Draft PROJ lines 120,000 and 480,000 on the WBS; TOPDOWN lines unchanged |
| PLN-004 | Run push project twice | Same totals (no doubling) |
| PLN-005 | Delete one month in the project model, push | That month disappears from the hub; other sources unchanged |
| PLN-006 | Planner edits Draft cell 240,000 → 250,000, publishes | Draft total 2,050,000 |
| PLN-007 | Run approve | Approved = Draft (2,050,000) |
| PLN-008 | Planner tries to change Approved | Blocked by data locking |
| PLN-009 | S/4 test run | Finished, test mode on, filter Approved, 48 records read, nothing posted |
| PLN-010 | S/4 live run | Plan data posted successfully, 48 records |
| PLN-011 | Financial Plan Data | 12 × 110,000.00 and 12 × 60,833.33, budget period 2027 |
| PLN-012 | Second live run without change | Totals in S/4 unchanged |
| PLN-013 | Remove a line in Draft, approve, live run | Line removed in S/4 (full load) |
| PLN-014 | Integration user with display-only role | "only authorizes you to display data" — confirms role requirement |

![Approved plan in S/4HANA](../../sac-planning_tdd_assets/step-s4-plan-data.png)

# 15. Known Limits and SAP Escalations

- Budget period is mandatory for budget-relevant plan categories and is **not derived**: send it (fixed value or dimension). A load without it lands under a blank budget period and can make a year look zero.
- Functional area is not derived from the WBS during the import; map it if availability control or reporting needs it. Profit centre and segment are derived.
- Full load replaces only data **this configuration** posted. Lines loaded earlier by file or another configuration into the same category stay and add up — delete them (F4074) before the first SAC load or make SAC the only source of that category.
- If SAC sends a fiscal period code instead of a calendar date, the import fails with "Period … doesn't exist in fiscal year variant". Send the Date, or a `PPPYYYY` property via attribute mapping.
- Special periods 13–16 cannot be planned from a calendar Date; roll them into period 12 or send a `PPPYYYY` property.
- SAC calendar data action tasks fail with a generic error if the data action has an unsaved model change; open and save the data action.
- A data action whose target version is public and published by the starter must use *Publish and fail if there are warnings* to avoid half-published results.

# 16. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| Provider value help empty in Manage Financial Plan Data Jobs | Model not *Allow Export and API Access*, or OAuth client wrong | Tick the model setting; re-check client ID/secret; *Check Connection* |
| "Client authentication failed" on Check Connection | Client ID from a deleted SAC client | Update the outbound user |
| "Your user master record only authorizes you to display data" | Display catalog only | Role with SAP_FIN_BC_OH_PLN_PC (change) |
| Test run reads 0 records | Filter value not exactly `public.Approved`, or Approved empty | Check version ID (with `public.`) and run approve |
| Mapping error for COSTCENTER | Source field name typed wrongly | Use the value help; names are the SAC dimension IDs |
| Plan doubled in S/4 | Earlier file load in the same category | F4074 delete by timestamp; reload |
| Year shows zero in Financial Plan Data | Lines with blank budget period mirror real lines | Delete the blank-budget-period load by timestamp; add BUDGETPERIOD to the mapping |
| "The data action contains errors, so it couldn't run" from a starter | Model changed after the action was saved | Open, validate, save the action |
| Push wiped another team's plan | Delete step without a source filter | Every DELETE must sit under `MEMBERSET [d/PLN_SRC] = "<own source>"` |

# Appendix A — Source File Index

| File | Content |
|---|---|
| `models/PLN_DEMO_HUB.model-definition.md` | Hub dimensions, measure, settings |
| `models/PLN_DEMO_PROJ.model-definition.md` | Bottom-up model |
| `data-actions/PLN_DEMO_DA_SPREAD.af` | Spread script |
| `data-actions/PLN_DEMO_DA_PUSH_PROJ.md` | Two-step push (script + cross-model copy settings) |
| `data-actions/PLN_DEMO_DA_APPROVE.af` | Approve script |
| `data-actions/optional-PLN_DA_CLASSIFY_CHANGES.af` | Optional SUPL/RETN/SEND/RECV classification |
| `templates/01-envelope-upload.csv` … `04-…csv` + `README.md` | Upload templates and import rules |
| `s4-pull/DEMO_PLN_HUB.pull-configuration.md` | Tenant, configuration, mapping, filter, run results |
| `story/PLN_DEMO_STORY.layout.md` | Story layout and starters |
| `scripts/01-reconcile-envelope-draft-approved.sql` | Reconciliation query |
| `scripts/02-s4-plan-data-check.md` | S/4HANA verification steps |

# Appendix B — Demo

[`demo.mp4`](../../../../assets/working-examples/sac-planning/demo.mp4) — 19 captioned steps, recorded in a test SAC tenant and a test S/4HANA tenant with the neutral demo objects above: envelope file load and mapping, bottom-up project model, the three data actions, the planning story (spread, push, bottom-up change, approve), the S/4HANA pull configuration (provider, mapping, filter), test run, live run and the posted plan in Financial Plan Data.
