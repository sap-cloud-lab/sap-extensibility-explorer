# STO Mass Upload — RAP developer accelerator

**Lane:** Developer extensibility (ABAP Cloud, RAP, SAPUI5) · **Product:** SAP S/4HANA Cloud Public Edition · **Status:** built and tested in the reference development tenant, transport open

**Code:** [`source/sto-mass-upload`](source/sto-mass-upload) — 41 ABAP objects in `abap/`, the SAPUI5 front end in `webapp/`, the object list in [`OBJECTS.md`](source/sto-mass-upload/OBJECTS.md).

**Demo:** [`demo-01-sto-mass-upload.mp4`](../../assets/working-examples/rap-apps/demo-01-sto-mass-upload.mp4) (83 seconds).

---

## 1. Executive summary

Warehouses and stores raise hundreds of stock transport orders (STOs) at a time, usually from a planning spreadsheet. SAP's standard app (Manage Purchase Orders / Create Stock Transport Order) creates one order at a time, so the work is slow and error-prone.

STO Mass Upload takes the spreadsheet, groups its lines into STOs, checks every line against SAP **without saving anything**, shows SAP's own messages the way ME21N does, and then posts only the STOs that are clean. Lines with errors stay held in the app until they are fixed. Nothing goes into SAP until the user chooses Post.

| What the business gets | How |
|---|---|
| Hundreds of STOs from one Excel file | One upload, grouped by the Sequence column into one STO per sequence |
| No bad orders in SAP | Every STO is simulated first (`COMMIT ENTITIES IN SIMULATION MODE`); only clean ones post |
| Errors fixed in place | Edit the STO screen, change the line, add or delete lines, simulate again |
| Consumable and stock STOs in one file | Order type per line; consumables carry cost centre or WBS plus G/L account |
| No timeouts on large files | Posting runs in the background (bgPF) in chunks of 2,000 lines |
| Audit trail | Every upload, line, STO number, SAP message and user is kept in custom tables |

## 2. Business problem

- Planners build STO lists in Excel (receiving plant, product, quantity, purchasing group, and for consumables the cost object and G/L account).
- Keying them one by one into SAP takes hours and gives typing errors.
- SAP's errors only show at save, one order at a time; the planner cannot see the whole file's problems up front.
- The earlier workaround was a side-by-side BTP (CAP) upload app. It needed BTP runtime, destinations and a communication user, and the team wanted the logic inside S/4HANA, on-stack, under the same transport and role model as the rest of the system.

## 3. What the app does, screen by screen

| Step | Screen | What happens |
|---|---|---|
| 1 | **Upload** list | Choose the .xlsx (or download the template first). The file is read on the server by `ZCL_CFA_STOUPL_XLSX` (XCO `xco_cp_xlsx`). Each upload gets a temporary ID `UPLD_<date> <time>(<id>)`. |
| 2 | Upload row | Lines are grouped by **Sequence** into one STO each. The row shows lines, status chips (*1 ready, 2 held*) and a one-line message summary (*1 duplicate, 6 warnings*). |
| 3 | **Simulate** | Background check of every STO through SAP's STO business object in simulation mode. SAP messages are stored per line, grouped Header / Item / Account assignment, with message class and number, as ME21N shows them. |
| 4 | Messages popup | Click the message link to see every SAP message for that upload or STO. |
| 5 | **Edit Stock Transport Order** | Draft edit of one STO: change product, quantity, plant, purchasing group, cost centre, WBS, G/L, item text, delivery address. **Add line** copies the first line's organisational fields; delete removes a line. *Errors only* filter jumps to the problem lines. |
| 6 | **Post** | Posts the clean STOs in the background. Each line gets its STO number and item. Held lines stay for correction. *Download Unposted Lines* exports what is left back to Excel. |
| — | Duplicate check | Warns when the same product / plant / quantity was uploaded recently (by anyone), so double uploads are caught before posting. |
| — | Purchasing group map | Maintains which purchasing groups belong to a plant. If a plant has more than one, the user must choose; if one, it is derived. |
| — | Related apps | Links to the standard STO and purchase order apps for the posted documents. |

Phone and tablet layouts are supported (tested at iPhone portrait and landscape sizes).

## 4. Architecture

```
Excel (.xlsx)
   │  upload (Attachment field on the run)
   ▼
ZR_CFA_STOUPLRUN (RAP BO, managed, draft)  ──  ZR_CFA_STOUPLPGMAP (purchasing-group map BO)
   ├─ Run    → ZCFA_STOUPL_RUN   (+ draft ZCFA_STOUPL_RUND)
   ├─ Item   → ZCFA_STOUPL_ITM   (+ draft ZCFA_STOUPL_ITMD)
   └─ Msg    → ZCFA_STOUPL_MSG
   │  determinations: parseFile, setRunId, setRowNo, resetStatus
   │  actions: checkRun, postRun, processRun (run) · postSequence (STO)
   ▼
ZCL_CFA_STOUPL_ENGINE ── start() queues lines, creates bgPF processes
   │  cl_bgmc_process_factory → ZCL_CFA_STOUPL_OP (if_bgmc_op_single_tx_uncontr)
   ▼
process_group():
   MODIFY ENTITIES OF I_StockTransportOrderTP   (create header, items, notes, account assignment)
   C: COMMIT ENTITIES IN SIMULATION MODE         → messages only
   P/S/A: COMMIT ENTITIES BEGIN … END            → STO number back on the line
   set_delivery_address(): I_PurchaseOrderTP_2  (manual delivery address on the item)
   ▼
Service ZUI_CFA_STOUPL (OData V4 UI binding ZUI_CFA_STOUPL_O4)
   ▼
SAPUI5 freestyle app ZCFA_IHS_STOUPL (BSP) → IAM app ZCFA_IHS_STOUPL_EXT → business catalog ZCFA_IHS_STOUPL_BC_0001 → business role
```

Value helps are custom CDS views over released views: plant, product (with the consumable indicator), purchasing group, cost centre, WBS element, G/L account, region, delivery address.

## 5. Object inventory

| Layer | Objects |
|---|---|
| Tables | `ZCFA_STOUPL_RUN`, `ZCFA_STOUPL_ITM`, `ZCFA_STOUPL_MSG`, `ZCFA_STOUPL_PGM` and draft tables `…_RUND`, `…_ITMD`, `…_PGMD` |
| Data definitions | `ZR_/ZC_CFA_STOUPLRUN`, `ZR_/ZC_CFA_STOUPLITEM`, `ZC_CFA_STOUPLMSG`, `ZR_/ZC_CFA_STOUPLPGMAP`, `ZC_CFA_STOUPLUPLOADER`, value helps `ZI_CFA_STOUPL_VH*` (8) |
| Metadata extensions | `ZC_CFA_STOUPLRUN`, `ZC_CFA_STOUPLITEM`, `ZC_CFA_STOUPLPGMAP` |
| Behaviour | `ZR_/ZC_CFA_STOUPLRUN`, `ZR_/ZC_CFA_STOUPLPGMAP`; classes `ZBP_R_CFA_STOUPLRUN`, `ZBP_R_CFA_STOUPLPGMAP` |
| Engine | `ZCL_CFA_STOUPL_ENGINE` (978 lines), `ZCL_CFA_STOUPL_OP`, `ZCL_CFA_STOUPL_XLSX` |
| Service | `ZUI_CFA_STOUPL` (definition), `ZUI_CFA_STOUPL_O4` (binding, OData V4 UI) |
| Front end | BSP `ZCFA_IHS_STOUPL` (SAPUI5 freestyle, files in `webapp/`) |
| Authorisation | IAM app `ZCFA_IHS_STOUPL_EXT`, business catalog `ZCFA_IHS_STOUPL_BC` / `_0001` |

Full list with ADT types: [`OBJECTS.md`](source/sto-mass-upload/OBJECTS.md).

## 6. SAP interfaces used (all released for ABAP Cloud)

| Purpose | Released object |
|---|---|
| Create, check and post STOs | `I_StockTransportOrderTP` (EML `MODIFY ENTITIES`, `COMMIT ENTITIES IN SIMULATION MODE`, `COMMIT ENTITIES BEGIN … END`) |
| Write the delivery address on the item | `I_PurchaseOrderTP_2` (the STO BO only reads the address) |
| Background processing | bgPF: `cl_bgmc_process_factory`, `if_bgmc_op_single_tx_uncontr` |
| Read the Excel file | XCO `xco_cp_xlsx` |
| Consumable indicator on the product | custom field `YY1_ConsumptionIndicat_PLT` on the product plant data (customer-specific — see section 7) |

## 7. Values to change for a new customer

| Where | Reference value | Change to |
|---|---|---|
| `ZCL_CFA_STOUPL_ENGINE` constants | STO type `UD`, company code `2000`, supplying plant `2000`, purchasing org `2000`, currency `AUD`, storage location `0001` | the customer's STO document type and org units |
| `ZCL_CFA_STOUPL_ENGINE` | max 500 lines per STO, 2,000 lines per background chunk, max 6 chunks | keep unless volumes need more |
| `ZI_CFA_STOUPL_VHGLACCT`, `…VHCOSTCTR`, `…VHWBS` | `where CompanyCode = '2000'` | the customer's company code |
| `ZI_CFA_STOUPL_VHPROD` | `YY1_ConsumptionIndicat_PLT` | the customer's own consumable flag, or remove the column |
| `ZBP_R_CFA_STOUPLPGMAP` | default map rows, e.g. plant 2000 → groups 704 SLC, 705 PPCSE | the customer's plants and purchasing groups (or maintain in the app) |
| Front end `i18n`, `Template.js` | template columns and labels | keep the columns; relabel if the customer uses other terms |
| Namespace | `Z…CFA…` | the customer's prefix (search and replace before import) |

## 8. Rebuild runbook for a new tenant

Done by a developer through the customer's browser session and ADT. No BTP subaccount is needed.

1. **Prerequisites.** Developer user with the developer business role; a software component and package (for example `ZSTOUPL`); an open transport; scope item for STOs active (stock transport orders in the purchasing configuration).
2. **Tables** — create the 7 tables from `abap/*.tabl.astabl` in this order: run, item, message, map, then the 3 draft tables. Activate.
3. **Value helps and interface views** — create `ZI_CFA_STOUPL_VH*`, then `ZR_CFA_STOUPLRUN`, `ZR_CFA_STOUPLITEM`, `ZR_CFA_STOUPLPGMAP`. Replace company code and custom field (section 7). Activate.
4. **Projection views and metadata extensions** — `ZC_*` views and `.ddlx` files. Activate.
5. **Behaviour definitions** — `ZR_` then `ZC_` for run and map. Activate with the behaviour classes created empty first (ADT quick fix), then paste the class sources and activate together.
6. **Engine classes** — `ZCL_CFA_STOUPL_XLSX`, `ZCL_CFA_STOUPL_ENGINE`, `ZCL_CFA_STOUPL_OP`. Adjust the constants. Activate.
7. **Service** — service definition `ZUI_CFA_STOUPL`, binding `ZUI_CFA_STOUPL_O4` (OData V4 – UI). Publish.
8. **Front end** — deploy `webapp/` as BSP `ZCFA_IHS_STOUPL` (from Business Application Studio, or a PUT to `/sap/opu/odata/UI5/ABAP_REPOSITORY_SRV` with the zipped app). Bump `sap.app.applicationVersion` in `manifest.json` on every deploy.
9. **Launchpad** — IAM app (type UI5 / external app) pointing at the BSP and the service; business catalog; add to a business role; assign users. Publish the IAM app and catalog locally.
10. **Smoke test** — section 9. Then release the transport and import to test.

## 9. Test script

| # | Test | Expected |
|---|---|---|
| 1 | Download template, fill 3 sequences (2 stock, 1 consumable), upload | 3 STOs on one upload row, status *Not simulated* |
| 2 | Simulate | Each STO *Ready* or *Held* with SAP messages; nothing in SAP (check Manage Stock Transport Orders) |
| 3 | Consumable line without cost centre | Held: "Consumables need a Cost Center or a WBS Element" |
| 4 | Plant with two purchasing groups and none given | Held: plant has several purchasing groups — choose one |
| 5 | Edit the held STO, fix the line, **Add line**, simulate | New row numbered after the last row; STO turns *Ready* |
| 6 | Post | STO numbers on every line; posted STOs visible in the standard app |
| 7 | Upload the same file again | Duplicate warning on the matching lines |
| 8 | 2,500-line file | Two background chunks; no timeout; counts correct |
| 9 | User without the role | App tile not visible; service returns 403 |

## 10. Known limits and open SAP cases

- **Delivery address:** written to the STO item through `I_PurchaseOrderTP_2`; SAP does not keep a manual address on STO items in every case. The line message says when it was not kept.
- **Consumables search help:** the standard product search does not filter on the consumable flag; SAP case 1713786 raised (High) for the consumables search help and grid behaviour.
- **One STO per sequence**, at most 500 lines per STO (constant).
- Posting runs as the uploading user in the background, so the user's own purchasing authorisations apply.

## 11. Escalation notes

- If `COMMIT ENTITIES IN SIMULATION MODE` returns no messages but posting fails, compare the late (save-phase) messages in `ls_creported`; the engine logs both early and late messages.
- bgPF failures show as *Background processing could not start* on the run with the `cx_bgmc` text; lines are reset so the user can retry.
- RAP entity names in EML use a doubled backslash in source: `zr_cfa_stouplrun\\Item`.
