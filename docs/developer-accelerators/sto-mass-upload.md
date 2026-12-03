# STO Mass Upload — Technical Design and Implementation Guide

This page holds the full technical design, build steps, source code, test script and support notes for the STO Mass Upload app, so it can be rebuilt for another customer.

Prepared Date: 2026-12-03
System Context: SAP S/4HANA Cloud Public Edition, ABAP Cloud developer extensibility (RAP) and SAPUI5
Primary Solution Objects: ZR_STOUPLRUN, ZCL_STOUPL_ENGINE, ZUI_STOUPL_O4, BSP ZSTOUPL
Source Code: [`source/sto-mass-upload`](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload) — every object listed in Appendix A
Demo: [`demo-01-sto-mass-upload.mp4`](../../assets/working-examples/rap-apps/demo-01-sto-mass-upload.mp4)

# 1. Executive Summary

Warehouses and distribution centres raise hundreds of stock transport orders (STOs) at a time, normally from a planning spreadsheet. In SAP S/4HANA Cloud Public Edition the standard apps create one STO at a time, and SAP's errors only appear when each order is saved.

STO Mass Upload is an on-stack app built with ABAP Cloud (RAP) and SAPUI5. The planner uploads the spreadsheet, the app groups the lines into one STO per Sequence number, checks every STO against SAP **without saving anything**, and shows SAP's own messages the way ME21N does. Clean STOs post in the background. STOs with errors stay held in the app, the planner corrects them in place (change, add or delete lines) and posts again. Every upload, line, STO number and SAP message is kept for audit.

The solution uses only released SAP objects: the Stock Transport Order business object `I_StockTransportOrderTP`, the purchase order business object `I_PurchaseOrderTP_2` for the delivery address, the Background Processing Framework (bgPF) and the XCO Excel reader. It needs no BTP runtime, no integration user and no middleware.

![Architecture](tdd_assets/sto_architecture.png)

# 2. Business Requirement and Problem Statement

The requirement was to create large numbers of STOs from a spreadsheet, see every SAP error before anything is saved, and let the business — not IT — fix and re-post the failures.

| Business requirement | Status | How it is met |
|---|---|---|
| Upload many STOs from one Excel file | Delivered | One upload; lines grouped by Sequence into one STO each |
| Stock (inventory) and consumable STOs in the same file | Delivered | Order Type per line; consumables carry cost centre or WBS plus G/L account |
| See all SAP errors before saving | Delivered | `COMMIT ENTITIES IN SIMULATION MODE` per STO; messages stored per row |
| SAP's message text, class and number as in ME21N | Delivered | Messages grouped Header / Item / Account assignment |
| Fix errors in the app without a new file | Delivered | Edit Stock Transport Order screen (draft): change, add, delete lines |
| Post only the clean STOs | Delivered | Post selected STOs; STOs with errors stay held |
| No timeouts on large files | Delivered | bgPF, 2,000 lines per chunk, up to 6 chunks |
| Stop double uploads | Delivered | Duplicate check across recent uploads (product, plant, quantity) |
| Purchasing group derived from the plant | Delivered | Plant-to-purchasing-group map maintained in the app |
| Deliver to an address other than the plant | Partly | Written to the item via `I_PurchaseOrderTP_2`; SAP does not keep a manual address on every STO item (Section 16) |
| Download what is left and re-upload | Delivered | Download Unposted Lines (Excel) |
| Audit trail | Delivered | Upload, line, STO number, messages, user and time in custom tables |

# 3. Scope and Assumptions

- SAP S/4HANA Cloud Public Edition with the stock transport order scope active and a developer tenant (ADT access).
- One supplying plant, one purchasing organisation and one company code per installation (constants in the engine; change for multi-entity use).
- STO document type with the item category used for stock (inventory) and consumable (account-assigned) lines.
- Posting runs as the user who uploads, so SAP's own purchasing authorisations apply.
- The Excel template is the one delivered with the app (first sheet, header row starting "Sequence"). Other layouts are rejected with a clear message.
- Out of scope: goods issue and goods receipt postings (a separate app), approval workflow (SAP's standard release strategy applies after posting).

# 4. Standard SAP Analysis

| Standard option | Result | Why it was not enough |
|---|---|---|
| Create Stock Transport Order / Manage Purchase Orders | One STO at a time | Too slow for hundreds of lines; errors only at save |
| Import Purchase Orders / migration objects | Not for day-to-day use | Migration Cockpit is for go-live data, not operational uploads |
| Side-by-side BTP (CAP) upload app | Works | Needs BTP runtime, destinations, a communication user and a second support model |
| API `API_STOCKTRANSPORTORDER` via middleware | Works | Needs CPI/BTP, integration users and monitoring outside S/4HANA |
| **On-stack RAP app (this solution)** | **Selected** | Runs inside S/4HANA, uses released BOs, SAP's checks and the user's own authorisations |

# 5. Target Architecture and Design Decisions

| Decision | Choice | Reason |
|---|---|---|
| Where the logic runs | On-stack ABAP Cloud (RAP) | Clean core, one transport and role model, no BTP |
| How STOs are created | EML `MODIFY ENTITIES OF I_StockTransportOrderTP` | Released business object with SAP's full validation |
| How errors are found before saving | `COMMIT ENTITIES IN SIMULATION MODE` | Runs SAP's save checks without writing anything |
| How large files avoid timeouts | bgPF (`cl_bgmc_process_factory`) | Released background framework; chunks of 2,000 lines |
| How the Excel file is read | XCO `xco_cp_xlsx` on the server | Released; no client-side parsing rules to keep in step |
| Editing held STOs | RAP draft on run and items | Users change, add and delete lines safely; Activate saves |
| User interface | SAPUI5 freestyle on Fiori elements pages | List grouped by upload, ME21N-style message popups, phone layout |
| Delivery address | `I_PurchaseOrderTP_2` after the STO is saved | The STO BO only reads the address |

# 6. Object Inventory and Purpose

| Object | Type | Purpose |
|---|---|---|
| `ZSTOUPL_RUN` / `ZSTOUPL_RUND` | Table / draft table | One row per upload: file, status, counts, background job mode |
| `ZSTOUPL_ITM` / `ZSTOUPL_ITMD` | Table / draft table | One row per spreadsheet line: sequence, order type, product, plant, quantities, account assignment, address, status, STO number |
| `ZSTOUPL_MSG` | Table | SAP messages per line: group (H/I/A), type, class, number, text |
| `ZSTOUPL_PGM` / `ZSTOUPL_PGMD` | Table / draft table | Plant-to-purchasing-group map |
| `ZR_STOUPLRUN`, `ZR_STOUPLITEM` | Interface views | Root and child entities of the upload BO |
| `ZC_STOUPLRUN`, `ZC_STOUPLITEM`, `ZC_STOUPLMSG` | Projection views | Service-facing views with value helps and UI annotations |
| `ZC_STOUPLUPLOADER` | View | Uploader names for the list filter |
| `ZR_STOUPLPGMAP`, `ZC_STOUPLPGMAP` | Views | Purchasing-group map BO |
| `ZI_STOUPL_VHPLANT`, `…VHPROD`, `…VHPURGRP`, `…VHCOSTCTR`, `…VHWBS`, `…VHGLACCT`, `…VHREGION`, `…VHADDR` | Value-help views | Search helps on released views; product help shows the consumable flag |
| `ZC_STOUPLRUN`, `ZC_STOUPLITEM`, `ZC_STOUPLPGMAP` (.ddlx) | Metadata extensions | Fiori annotations |
| `ZR_STOUPLRUN` / `ZC_STOUPLRUN` (BDEF) | Behaviour | Managed with draft; actions checkRun, postRun, processRun, postSequence |
| `ZR_STOUPLPGMAP` / `ZC_STOUPLPGMAP` (BDEF) | Behaviour | Map maintenance with draft; loadDefaults |
| `ZBP_R_STOUPLRUN` | Behaviour class | Determinations (parseFile, setRunId, setRowNo, resetStatus), actions, feature control, additional save |
| `ZBP_R_STOUPLPGMAP` | Behaviour class | Map defaults and authorisation |
| `ZCL_STOUPL_XLSX` | Class | Reads the template with XCO and returns lines |
| `ZCL_STOUPL_ENGINE` | Class | Pre-check, grouping, simulation, posting, message logging, delivery address, run totals |
| `ZCL_STOUPL_OP` | Class | bgPF operation (`if_bgmc_op_single_tx_uncontr`) that calls the engine per chunk |
| `ZUI_STOUPL` / `ZUI_STOUPL_O4` | Service definition / binding | OData V4 UI service |
| BSP `ZSTOUPL` | SAPUI5 app | Upload list, Edit STO, messages, value helps, duplicate check, template download |
| `ZSTOUPL_EXT`, `ZSTOUPL_BC`, `ZSTOUPL_BC_0001` | IAM app, business catalog | Authorisation and launchpad |

# 7. Data Model

### ZSTOUPL_ITM — STO upload - line

| Key | Field | Type |
|---|---|---|
| key | `item_uuid` | `sysuuid_x16` |
|  | `run_uuid` | `sysuuid_x16` |
|  | `row_no` | `abap.int4` |
|  | `seq_no` | `abap.int4` |
|  | `order_type` | `abap.char(20)` |
|  | `product` | `abap.char(40)` |
|  | `plant` | `abap.char(4)` |
|  | `purch_group` | `abap.char(3)` |
|  | `po_qty` | `abap.dec(13` |
|  | `gi_qty` | `abap.dec(13` |
|  | `cost_center` | `abap.char(10)` |
|  | `wbs_element` | `abap.char(24)` |
|  | `item_text` | `abap.char(255)` |
|  | `gl_account` | `abap.char(10)` |
|  | `status` | `abap.char(1)` |
|  | `message` | `abap.char(1000)` |
|  | `derived_pgrp` | `abap.char(3)` |
|  | `sto` | `abap.char(10)` |
|  | `sto_item` | `abap.numc(5)` |
|  | `created_by` | `abp_creation_user` |
|  | `created_at` | `abp_creation_tstmpl` |
|  | `last_changed_by` | `abp_lastchange_user` |
|  | `last_changed_at` | `abp_lastchange_tstmpl` |
|  | `local_last_changed_at` | `abp_locinst_lastchange_tstmpl` |
|  | `dlv_name1` | `abap.char(40)` |
|  | `dlv_name2` | `abap.char(40)` |
|  | `dlv_street` | `abap.char(60)` |
|  | `dlv_house_no` | `abap.char(10)` |
|  | `dlv_city` | `abap.char(40)` |
|  | `dlv_postcode` | `abap.char(10)` |
|  | `dlv_region` | `abap.char(3)` |
|  | `dlv_country` | `abap.char(3)` |

### ZSTOUPL_ITMD — STO upload - line (draft)

| Key | Field | Type |
|---|---|---|
| key | `mandt` | `abap.clnt` |
| key | `itemuuid` | `sysuuid_x16` |
|  | `runuuid` | `sysuuid_x16` |
|  | `rowno` | `abap.int4` |
|  | `sequenceno` | `abap.int4` |
|  | `ordertype` | `abap.char(20)` |
|  | `product` | `abap.char(40)` |
|  | `plant` | `abap.char(4)` |
|  | `purchasinggroup` | `abap.char(3)` |
|  | `poquantity` | `abap.dec(13` |
|  | `giquantity` | `abap.dec(13` |
|  | `costcenter` | `abap.char(10)` |
|  | `wbselement` | `abap.char(24)` |
|  | `itemtext` | `abap.char(255)` |
|  | `glaccount` | `abap.char(10)` |
|  | `status` | `abap.char(1)` |
|  | `statuscriticality` | `abap.int1` |
|  | `statusname` | `abap.char(20)` |
|  | `message` | `abap.char(1000)` |
|  | `derivedpurchasinggroup` | `abap.char(3)` |
|  | `stocktransportorder` | `abap.char(10)` |
|  | `stocktransportorderitem` | `abap.numc(5)` |
|  | `createdby` | `abp_creation_user` |
|  | `createdat` | `abp_creation_tstmpl` |
|  | `lastchangedby` | `abp_lastchange_user` |
|  | `lastchangedat` | `abp_lastchange_tstmpl` |
|  | `locallastchangedat` | `abp_locinst_lastchange_tstmpl` |
|  | `deliveryname1` | `abap.char(40)` |
|  | `deliveryname2` | `abap.char(40)` |
|  | `deliverystreet` | `abap.char(60)` |
|  | `deliveryhousenumber` | `abap.char(10)` |
|  | `deliverycity` | `abap.char(40)` |
|  | `deliverypostalcode` | `abap.char(10)` |
|  | `deliveryregion` | `abap.char(3)` |
|  | `deliverycountry` | `abap.char(3)` |

### ZSTOUPL_MSG — STO upload - SAP messages

| Key | Field | Type |
|---|---|---|
| key | `msg_uuid` | `sysuuid_x16` |
|  | `run_uuid` | `sysuuid_x16` |
|  | `seq_no` | `abap.int4` |
|  | `row_no` | `abap.int4` |
|  | `item_no` | `abap.int4` |
|  | `kind` | `abap.char(1)` |
|  | `severity` | `abap.char(1)` |
|  | `msgid` | `abap.char(20)` |
|  | `msgno` | `abap.numc(3)` |
|  | `text` | `abap.char(255)` |
|  | `sort_no` | `abap.int4` |
|  | `created_at` | `timestampl` |

### ZSTOUPL_PGM — STO upload - plant to PG

| Key | Field | Type |
|---|---|---|
| key | `map_uuid` | `sysuuid_x16` |
|  | `plant` | `abap.char(4)` |
|  | `purch_group` | `abap.char(3)` |
|  | `is_default` | `abap_boolean` |
|  | `plant_name` | `abap.char(60)` |
|  | `pgrp_name` | `abap.char(60)` |
|  | `created_by` | `abp_creation_user` |
|  | `created_at` | `abp_creation_tstmpl` |
|  | `last_changed_by` | `abp_lastchange_user` |
|  | `last_changed_at` | `abp_lastchange_tstmpl` |
|  | `local_last_changed_at` | `abp_locinst_lastchange_tstmpl` |

### ZSTOUPL_PGMD — STO upload - PG map (draft)

| Key | Field | Type |
|---|---|---|
| key | `mandt` | `abap.clnt` |
| key | `mapuuid` | `sysuuid_x16` |
|  | `plant` | `abap.char(4)` |
|  | `purchasinggroup` | `abap.char(3)` |
|  | `isdefault` | `abap_boolean` |
|  | `plantname` | `abap.char(60)` |
|  | `purchasinggroupname` | `abap.char(60)` |
|  | `createdby` | `abp_creation_user` |
|  | `createdat` | `abp_creation_tstmpl` |
|  | `lastchangedby` | `abp_lastchange_user` |
|  | `lastchangedat` | `abp_lastchange_tstmpl` |
|  | `locallastchangedat` | `abp_locinst_lastchange_tstmpl` |

### ZSTOUPL_RUN — STO upload - run

| Key | Field | Type |
|---|---|---|
| key | `run_uuid` | `sysuuid_x16` |
|  | `run_id` | `abap.numc(10)` |
|  | `file_name` | `abap.char(255)` |
|  | `mime_type` | `abap.char(128)` |
|  | `attachment` | `abap.rawstring(0)` |
|  | `status` | `abap.char(1)` |
|  | `job_mode` | `abap.char(1)` |
|  | `total_lines` | `abap.int4` |
|  | `ok_lines` | `abap.int4` |
|  | `warning_lines` | `abap.int4` |
|  | `error_lines` | `abap.int4` |
|  | `posted_lines` | `abap.int4` |
|  | `sto_count` | `abap.int4` |
|  | `status_text` | `abap.char(255)` |
|  | `processed_at` | `abap.utclong` |
|  | `created_by` | `abp_creation_user` |
|  | `created_at` | `abp_creation_tstmpl` |
|  | `last_changed_by` | `abp_lastchange_user` |
|  | `last_changed_at` | `abp_lastchange_tstmpl` |
|  | `local_last_changed_at` | `abp_locinst_lastchange_tstmpl` |

### ZSTOUPL_RUND — STO upload - run (draft)

| Key | Field | Type |
|---|---|---|
| key | `mandt` | `abap.clnt` |
| key | `runuuid` | `sysuuid_x16` |
|  | `runid` | `abap.numc(10)` |
|  | `filename` | `abap.char(255)` |
|  | `mimetype` | `abap.char(128)` |
|  | `attachment` | `abap.rawstring(0)` |
|  | `status` | `abap.char(1)` |
|  | `statuscriticality` | `abap.int1` |
|  | `statusname` | `abap.char(20)` |
|  | `jobmode` | `abap.char(1)` |
|  | `totallines` | `abap.int4` |
|  | `oklines` | `abap.int4` |
|  | `warninglines` | `abap.int4` |
|  | `errorlines` | `abap.int4` |
|  | `postedlines` | `abap.int4` |
|  | `stocount` | `abap.int4` |
|  | `statustext` | `abap.char(255)` |
|  | `processedat` | `abap.utclong` |
|  | `createdby` | `abp_creation_user` |
|  | `createdat` | `abp_creation_tstmpl` |
|  | `lastchangedby` | `abp_lastchange_user` |
|  | `lastchangedat` | `abp_lastchange_tstmpl` |
|  | `locallastchangedat` | `abp_locinst_lastchange_tstmpl` |


# 8. Behaviour Design

```abap
managed implementation in class zbp_r_stouplrun unique;
strict ( 2 );
with draft;

define behavior for ZR_STOUplRun alias Run
persistent table zstoupl_run
draft table zstoupl_rund
with additional save
etag master LocalLastChangedAt
lock master total etag LastChangedAt
authorization master ( global )
{
  create;
  update ( features : instance );
  delete ( features : instance );
  association _Item { create; with draft; }

  field ( numbering : managed, readonly ) RunUuid;
  field ( readonly ) RunId, Status, StatusCriticality, StatusName, JobMode, TotalLines, OkLines, WarningLines,
                     ErrorLines, PostedLines, StoCount, StatusText, ProcessedAt,
                     CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, LocalLastChangedAt;

  action ( features : instance ) checkRun result [1] $self;
  action ( features : instance ) postRun result [1] $self;
  action ( features : instance ) processRun result [1] $self;

  determination parseFile on modify { field Attachment; }
  determination setRunId on save { create; }

  draft action ( features : instance ) Edit;
  draft action Activate optimized;
  draft action Discard;
  draft action Resume;
  draft determine action Prepare;

  side effects
  {
    field Attachment affects $self, entity _Item;
    action checkRun affects $self, entity _Item;
    action postRun affects $self, entity _Item;
    action processRun affects $self, entity _Item;
  }

  mapping for zstoupl_run
  {
    RunUuid            = run_uuid;
    RunId              = run_id;
    FileName           = file_name;
    MimeType           = mime_type;
    Attachment         = attachment;
    Status             = status;
    JobMode            = job_mode;
    TotalLines         = total_lines;
    OkLines            = ok_lines;
    WarningLines       = warning_lines;
    ErrorLines         = error_lines;
    PostedLines        = posted_lines;
    StoCount           = sto_count;
    StatusText         = status_text;
    ProcessedAt        = processed_at;
    CreatedBy          = created_by;
    CreatedAt          = created_at;
    LastChangedBy      = last_changed_by;
    LastChangedAt      = last_changed_at;
    LocalLastChangedAt = local_last_changed_at;
  }
}

define behavior for ZR_STOUplItem alias Item
persistent table zstoupl_itm
draft table zstoupl_itmd
etag master LocalLastChangedAt
lock dependent by _Run
authorization dependent by _Run
{
  update ( features : instance );
  delete ( features : instance );

  field ( numbering : managed, readonly ) ItemUuid;
  field ( readonly ) RunUuid, RowNo, Status, StatusCriticality, StatusName, Message, DerivedPurchasingGroup,
                     StockTransportOrder, StockTransportOrderItem,
                     CreatedBy, CreatedAt, LastChangedBy, LastChangedAt, LocalLastChangedAt;

  determination setRowNo on modify { create; }
  determination resetStatus on modify { field SequenceNo, OrderType, Product, Plant, PurchasingGroup, POQuantity,
                                                GIQuantity, CostCenter, WBSElement, ItemText, GLAccount,
                                                DeliveryName1, DeliveryName2, DeliveryStreet, DeliveryHouseNumber,
                                                DeliveryCity, DeliveryPostalCode, DeliveryRegion, DeliveryCountry; }

  action ( features : instance, authorization : none ) postSequence result [1] $self;

  association _Run { with draft; }

  side effects
  {
    action postSequence affects $self, entity _Run;
    field SequenceNo affects $self;
    field OrderType affects $self;
    field Product affects $self;
    field Plant affects $self;
    field PurchasingGroup affects $self;
    field POQuantity affects $self;
    field CostCenter affects $self;
    field WBSElement affects $self;
    field GLAccount affects $self;
  }

  mapping for zstoupl_itm
  {
    ItemUuid                = item_uuid;
    RunUuid                 = run_uuid;
    RowNo                   = row_no;
    SequenceNo              = seq_no;
    OrderType               = order_type;
    Product                 = product;
    Plant                   = plant;
    PurchasingGroup         = purch_group;
    POQuantity              = po_qty;
    GIQuantity              = gi_qty;
    CostCenter              = cost_center;
    WBSElement              = wbs_element;
    ItemText                = item_text;
    GLAccount               = gl_account;
    Status                  = status;
    Message                 = message;
    DerivedPurchasingGroup  = derived_pgrp;
    StockTransportOrder     = sto;
    StockTransportOrderItem = sto_item;
    CreatedBy               = created_by;
    CreatedAt               = created_at;
    LastChangedBy           = last_changed_by;
    LastChangedAt           = last_changed_at;
    LocalLastChangedAt      = local_last_changed_at;
    DeliveryName1           = dlv_name1;
    DeliveryName2           = dlv_name2;
    DeliveryStreet          = dlv_street;
    DeliveryHouseNumber     = dlv_house_no;
    DeliveryCity            = dlv_city;
    DeliveryPostalCode      = dlv_postcode;
    DeliveryRegion          = dlv_region;
    DeliveryCountry         = dlv_country;
  }
}
```

| Element | When it runs | What it does |
|---|---|---|
| `parseFile` | Attachment changes | Reads the Excel with `ZCL_STOUPL_XLSX` and creates the items |
| `setRunId` | Save, on create | Temporary ID `UPLD_<date> <time>(<id>)` |
| `setRowNo` | Item create | Next row number = highest row + 1 (Add line) |
| `resetStatus` | Any editable item field changes | Line goes back to *Not checked* |
| `checkRun` | Simulate button | Queues all open lines, mode C (simulation) |
| `postRun` | Post button | Queues checked lines, mode P |
| `processRun` | Upload with auto-post | Mode A: check and post; STOs with errors stay held |
| `postSequence` | Post on selected STOs | Mode S: posts only the selected sequences |

# 9. Processing Logic

**Step 1 — Read the file.** `ZCL_STOUPL_XLSX=>parse` finds the header row (column A "Sequence", column B "Order Type"), reads columns A to S, normalises order type, product (leading zeros), quantities and dates.

**Step 2 — Pre-check (no SAP call).** For each line the engine checks:

| Check | Message |
|---|---|
| Sequence | Enter a whole number greater than 0 in Sequence. |
| Order type | Order Type must be Inventory or Consumables. |
| Product / plant / quantity | Enter a Product Number. · Enter the receiving Plant. · Enter a PO Quantity greater than zero. |
| Consumables | Consumables need a Cost Center or a WBS Element. · Consumables need a G/L Account. · Enter a Cost Center or a WBS Element, not both. |
| Purchasing group | Plant has no / several purchasing groups · group not valid for the plant · lines of one sequence resolve to different groups |
| STO size | One STO can have at most 500 lines. |
| Delivery address | Name, Street, Suburb and Postcode required together; valid state and 4-digit postcode |

**Step 3 — Build the STO in memory.** One `MODIFY ENTITIES` per sequence creates the header, items, item notes and (for consumables) account assignment:

```abap
    MODIFY ENTITIES OF i_stocktransportordertp
      ENTITY StockTransportOrder
        CREATE FIELDS ( StockTransportOrderType CompanyCode PurchasingOrganization PurchasingGroup SupplyingPlant DocumentCurrency )
        WITH lt_hdr
        CREATE BY \_StockTransportOrderItem
        FIELDS ( Plant Product OrderQuantity OrderQuantityUnit StorageLocation AccountAssignmentCategory )
        WITH lt_itm
      ENTITY StockTransportOrderItem
        CREATE BY \_STOItemNote
        FIELDS ( TextObjectType Language PlainLongText )
        WITH lt_note
        CREATE BY \_STOAccountAssignment
        FIELDS ( CostCenter WBSElementExternalID GLAccount )
        WITH lt_acc
      MAPPED DATA(ls_mapped)
      FAILED DATA(ls_failed)
      REPORTED DATA(ls_reported).
```

**Step 4 — Simulate or post.**

```abap
    IF iv_mode = 'C'.
      " ---- test run: SAP's save checks, nothing is saved
      COMMIT ENTITIES IN SIMULATION MODE
        RESPONSE OF i_stocktransportordertp
        FAILED DATA(ls_cfailed)
        REPORTED DATA(ls_creported).
```

In mode C nothing is saved; early (build) and late (save-check) messages are both logged per row. In modes P, A and S the engine runs `COMMIT ENTITIES BEGIN … END`, reads the STO number from the late mapping and writes it on each line.

**Step 5 — Background processing.**

```abap
    DO lv_chunks TIMES.
      DATA(lv_chunk) = sy-index - 1.
      TRY.
          DATA(lo_process) = cl_bgmc_process_factory=>get_default( )->create( ).
          lo_process->set_name( |STO upload { iv_mode } { lv_chunk + 1 }/{ lv_chunks }| ).
          lo_process->set_operation_tx_uncontrolled( NEW zcl_stoupl_op( iv_run_uuid = iv_run_uuid
                                                                              iv_mode     = iv_mode
                                                                              iv_chunk    = lv_chunk
                                                                              iv_chunks   = lv_chunks ) ).
          lo_process->save_for_execution( ).
        CATCH cx_bgmc INTO DATA(lx_bgmc).
          UPDATE zstoupl_itm SET status = ' ' WHERE run_uuid = @iv_run_uuid AND status = 'Q'.
          UPDATE zstoupl_run
             SET job_mode = ' ', status = 'N',
                 status_text = @( |Background processing could not start: { lx_bgmc->get_text( ) }| )
           WHERE run_uuid = @iv_run_uuid.
          RETURN.
      ENDTRY.
    ENDDO.
```

**Step 6 — Delivery address (optional).** After the STO is saved, `set_delivery_address` reads the item through `I_PurchaseOrderTP_2` and writes a manual delivery address. If SAP does not keep it, the line message says so.

**Step 7 — Totals.** `finalize_run` recounts ready, held and posted lines and sets the upload status.

# 10. Front-End Design

| File | Purpose |
|---|---|
| `webapp/manifest.json` | App descriptor, OData V4 model, routes Upload and StoEdit, semantic object `ZSTOMassUpload` |
| `webapp/ext/view/Upload.view.xml`, `ext/controller/Upload.controller.js` | Upload list grouped by upload, status chips, message summary, Simulate / Post / Delete, Download Unposted Lines, saved views, phone layout |
| `webapp/ext/view/StoEdit.view.xml`, `ext/controller/StoEdit.controller.js` | Edit Stock Transport Order: draft edit, Add line, delete lines, Errors-only filter, Simulate / Post |
| `webapp/ext/Api.js` | All OData calls: actions, draft Edit / Activate / Discard, add line |
| `webapp/ext/Messages.js` | ME21N-style messages popup |
| `webapp/ext/ValueHelp.js`, `ext/Consumables.js` | Search helps; consumable products filter |
| `webapp/ext/Duplicates.js` | Duplicate check across recent uploads |
| `webapp/template/Template.js` | The Excel template (embedded) for Download Template |
| `webapp/i18n/i18n.properties` | Texts |

# 11. Authorisation and Launchpad

1. IAM app `ZSTOUPL_EXT` (type External App / UI5) pointing at BSP `ZSTOUPL` and service `ZUI_STOUPL_O4`.
2. Business catalog `ZSTOUPL_BC` with the IAM app.
3. Add the catalog to the warehouse planner business role in Maintain Business Roles; assign users.
4. Posting runs as the user, so the role also needs SAP's standard STO authorisations for the supplying plant and purchasing organisation.

# 12. Values to Change for a New Customer

| Where | Reference value | Change to |
|---|---|---|
| `ZCL_STOUPL_ENGINE` constants | `c_sto_type = 'UD'`, `c_company = '2000'`, `c_supplying_plant = '2000'`, `c_purch_org = '2000'`, `c_currency = 'AUD'`, `c_sloc = '0001'` | Customer STO document type, company code, supplying plant, purchasing org, currency, issuing storage location |
| `ZCL_STOUPL_ENGINE` constants | `c_max_lines = 500`, `c_chunk_lines = 2000`, `c_max_chunks = 6` | Keep unless volumes need more |
| `ZI_STOUPL_VHGLACCT`, `ZI_STOUPL_VHCOSTCTR`, `ZI_STOUPL_VHWBS` | `where CompanyCode = '2000'` | Customer company code |
| `ZI_STOUPL_VHPROD` | custom field `YY1_ConsumptionIndicat_PLT` (product plant data) | The customer's own consumable flag, or remove the column |
| `ZBP_R_STOUPLPGMAP` → `loadDefaults` | Example plant / purchasing group rows | Customer plants and purchasing groups (or maintain in the app) |
| `engine` → delivery address check | Australian states and 4-digit postcode | Customer country rules |
| `webapp/template/Template.js` | Example template | Customer template (keep columns A–S and the "Sequence" header row) |
| Namespace | `Z…STOUPL…` | Customer prefix if required |

# 13. Step-by-Step Implementation for a New Customer

**Before you start:** a developer user with the developer business role in the customer's development tenant, Eclipse with ADT (or the ADT web access), an open transport, and the values in Section 12.

1. **Software component and package.** In ADT create package `ZSTOUPL` (or the customer's name) under the customer's software component; assign the transport.
2. **Tables.** New → Other → Database Table for each file in `abap/*.tabl.astabl`, in this order: `ZSTOUPL_RUN`, `ZSTOUPL_ITM`, `ZSTOUPL_MSG`, `ZSTOUPL_PGM`, then draft tables `ZSTOUPL_RUND`, `ZSTOUPL_ITMD`, `ZSTOUPL_PGMD`. Paste the source, activate.
3. **Value helps.** New → Data Definition for each `ZI_STOUPL_VH*.ddls.asddls`. Change the company code filter and the consumable field (Section 12). Activate.
4. **Interface views.** `ZR_STOUPLRUN`, `ZR_STOUPLITEM`, `ZR_STOUPLPGMAP`, then `ZC_STOUPLUPLOADER`. Activate together.
5. **Projection views and metadata extensions.** `ZC_STOUPLRUN`, `ZC_STOUPLITEM`, `ZC_STOUPLMSG`, `ZC_STOUPLPGMAP` and the three `.ddlx` files. Activate.
6. **Behaviour definitions.** Create `ZR_STOUPLRUN` and `ZR_STOUPLPGMAP` (paste source); use the ADT quick fix to create the empty behaviour classes `ZBP_R_STOUPLRUN`, `ZBP_R_STOUPLPGMAP`. Then create the projections `ZC_STOUPLRUN`, `ZC_STOUPLPGMAP`.
7. **Classes.** Create `ZCL_STOUPL_XLSX`, `ZCL_STOUPL_ENGINE`, `ZCL_STOUPL_OP` (global class + Local Types/Implementations tabs from the `.locals_imp.abap` files). Set the constants. Paste the behaviour class sources. Activate all inactive objects together (Ctrl+Shift+F3).
8. **Service.** New → Service Definition `ZUI_STOUPL` (exposes `ZC_STOUPLRUN`, `ZC_STOUPLITEM`, `ZC_STOUPLMSG`, `ZC_STOUPLPGMAP`, value helps). New → Service Binding `ZUI_STOUPL_O4`, type OData V4 – UI. Publish.
9. **Front end.** Deploy `webapp/` as BSP `ZSTOUPL`: from Business Application Studio (`npm run deploy`), or with a PUT to `/sap/opu/odata/UI5/ABAP_REPOSITORY_SRV/Repositories('ZSTOUPL')` with the zipped app (base64), package and transport. Increase `sap.app.applicationVersion` in `manifest.json` on every deploy.
10. **Launchpad and roles.** Create the launchpad app descriptor (semantic object `ZSTOMassUpload`, action `upload`), IAM app `ZSTOUPL_EXT`, business catalog `ZSTOUPL_BC`; publish locally; add to the planner role; assign users.
11. **Purchasing-group map.** Open the app → Plant to Purchasing Group → Load defaults or enter the customer's rows.
12. **Smoke test.** Run the test script in Section 15. Release the transport and import to the test tenant.

# 14. Deployment and Transport

- All ABAP objects, the BSP, the app descriptor, IAM app and catalog are in one transport (software collection for key-user items if any).
- Release in the development tenant, import to test, run the test script, then import to production with the customer's change approval.
- The BSP version shown in the app footer must match the `manifest.json` version that was tested.

# 15. Test Script

| # | Test | Expected result |
|---|---|---|
| 1 | Download Template, fill 3 sequences (2 inventory, 1 consumable), upload | One upload row with 3 STOs, status *Not simulated* |
| 2 | Simulate | Each STO *Ready* or *Held* with SAP messages; nothing created in SAP (check Manage Stock Transport Orders) |
| 3 | Consumable line without cost centre or WBS | Held: "Consumables need a Cost Center or a WBS Element." |
| 4 | Plant with two purchasing groups and none entered | Held: plant has several purchasing groups |
| 5 | Open a held STO, fix the line, Add line, Simulate | New row numbered after the last; STO *Ready* |
| 6 | Post selected STOs | STO numbers on every line; STOs visible in the standard app |
| 7 | Upload the same file again | Duplicate warning on the matching lines |
| 8 | File with 2,500 lines | Two background chunks; no timeout; totals correct |
| 9 | Download Unposted Lines | Excel with the held lines only |
| 10 | User without the role | No tile; service returns 403 |

# 16. Known Limits and SAP Escalations

| Limit | Detail | Position |
|---|---|---|
| Delivery address on STO items | Written via `I_PurchaseOrderTP_2`; SAP does not keep a manual address on STO items in every case | Raised with SAP; line message shows when it was not kept |
| Consumables search help | Standard product search cannot filter on the consumable flag | SAP case raised; the app's own value help filters it |
| One STO per sequence, max 500 lines | Engine constant | Increase only after volume testing |
| Posting user | Runs as the uploader in the background | User needs STO authorisations |

# 17. Operational Handover

- **Support entry point:** the upload row (Temporary ID) → Messages popup shows every SAP message with class and number.
- **Background jobs:** bgPF processes are named `STO upload <mode> <chunk>/<chunks>`; failures set the run status text to *Background processing could not start* and reset the queued lines.
- **Data retention:** uploads are kept; delete old uploads from the list (Delete) when no longer needed.

# 18. Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| "Header row not found" | File not saved as .xlsx or header row changed | Use Download Template; save as .xlsx |
| Simulate shows no messages but posting fails | Late (save) check message | Open Messages; late messages are logged after the build messages |
| Add line does nothing visible | *Errors only* filter on | The app switches the filter off and scrolls to the new row (v2.11.2+) |
| `ZR_STOUPLRUN\ITEM is not an entity` on activation | Single backslash in EML entity name | Write `zr_stouplrun\\Item` in source |
| 403 on the service | Role missing | Add catalog `ZSTOUPL_BC` to the user's role |

# Appendix A — Source File Index

| File | Link |
|---|---|
| `OBJECTS.md` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/OBJECTS.md) |
| `abap/zbp_r_stouplpgmap.clas.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zbp_r_stouplpgmap.clas.abap) |
| `abap/zbp_r_stouplpgmap.clas.locals_imp.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zbp_r_stouplpgmap.clas.locals_imp.abap) |
| `abap/zbp_r_stouplrun.clas.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zbp_r_stouplrun.clas.abap) |
| `abap/zbp_r_stouplrun.clas.locals_imp.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zbp_r_stouplrun.clas.locals_imp.abap) |
| `abap/zc_stouplitem.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zc_stouplitem.ddls.asddls) |
| `abap/zc_stouplitem.ddlx.asddlxs` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zc_stouplitem.ddlx.asddlxs) |
| `abap/zc_stouplmsg.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zc_stouplmsg.ddls.asddls) |
| `abap/zc_stouplpgmap.bdef.abdef` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zc_stouplpgmap.bdef.abdef) |
| `abap/zc_stouplpgmap.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zc_stouplpgmap.ddls.asddls) |
| `abap/zc_stouplpgmap.ddlx.asddlxs` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zc_stouplpgmap.ddlx.asddlxs) |
| `abap/zc_stouplrun.bdef.abdef` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zc_stouplrun.bdef.abdef) |
| `abap/zc_stouplrun.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zc_stouplrun.ddls.asddls) |
| `abap/zc_stouplrun.ddlx.asddlxs` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zc_stouplrun.ddlx.asddlxs) |
| `abap/zc_stoupluploader.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zc_stoupluploader.ddls.asddls) |
| `abap/zcl_stoupl_engine.clas.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zcl_stoupl_engine.clas.abap) |
| `abap/zcl_stoupl_engine.clas.locals_imp.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zcl_stoupl_engine.clas.locals_imp.abap) |
| `abap/zcl_stoupl_op.clas.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zcl_stoupl_op.clas.abap) |
| `abap/zcl_stoupl_op.clas.locals_imp.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zcl_stoupl_op.clas.locals_imp.abap) |
| `abap/zcl_stoupl_xlsx.clas.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zcl_stoupl_xlsx.clas.abap) |
| `abap/zcl_stoupl_xlsx.clas.locals_imp.abap` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zcl_stoupl_xlsx.clas.locals_imp.abap) |
| `abap/zi_stoupl_vhaddr.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zi_stoupl_vhaddr.ddls.asddls) |
| `abap/zi_stoupl_vhcostctr.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zi_stoupl_vhcostctr.ddls.asddls) |
| `abap/zi_stoupl_vhglacct.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zi_stoupl_vhglacct.ddls.asddls) |
| `abap/zi_stoupl_vhplant.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zi_stoupl_vhplant.ddls.asddls) |
| `abap/zi_stoupl_vhprod.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zi_stoupl_vhprod.ddls.asddls) |
| `abap/zi_stoupl_vhpurgrp.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zi_stoupl_vhpurgrp.ddls.asddls) |
| `abap/zi_stoupl_vhregion.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zi_stoupl_vhregion.ddls.asddls) |
| `abap/zi_stoupl_vhwbs.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zi_stoupl_vhwbs.ddls.asddls) |
| `abap/zr_stouplitem.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zr_stouplitem.ddls.asddls) |
| `abap/zr_stouplpgmap.bdef.abdef` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zr_stouplpgmap.bdef.abdef) |
| `abap/zr_stouplpgmap.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zr_stouplpgmap.ddls.asddls) |
| `abap/zr_stouplrun.bdef.abdef` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zr_stouplrun.bdef.abdef) |
| `abap/zr_stouplrun.ddls.asddls` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zr_stouplrun.ddls.asddls) |
| `abap/zstoupl_itm.tabl.astabl` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zstoupl_itm.tabl.astabl) |
| `abap/zstoupl_itmd.tabl.astabl` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zstoupl_itmd.tabl.astabl) |
| `abap/zstoupl_msg.tabl.astabl` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zstoupl_msg.tabl.astabl) |
| `abap/zstoupl_pgm.tabl.astabl` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zstoupl_pgm.tabl.astabl) |
| `abap/zstoupl_pgmd.tabl.astabl` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zstoupl_pgmd.tabl.astabl) |
| `abap/zstoupl_run.tabl.astabl` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zstoupl_run.tabl.astabl) |
| `abap/zstoupl_rund.tabl.astabl` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zstoupl_rund.tabl.astabl) |
| `abap/zui_stoupl.srvd.asrvd` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/abap/zui_stoupl.srvd.asrvd) |
| `webapp/Component.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/Component.js) |
| `webapp/ext/Api.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/ext/Api.js) |
| `webapp/ext/Consumables.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/ext/Consumables.js) |
| `webapp/ext/Duplicates.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/ext/Duplicates.js) |
| `webapp/ext/Messages.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/ext/Messages.js) |
| `webapp/ext/ValueHelp.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/ext/ValueHelp.js) |
| `webapp/ext/controller/StoEdit.controller.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/ext/controller/StoEdit.controller.js) |
| `webapp/ext/controller/Upload.controller.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/ext/controller/Upload.controller.js) |
| `webapp/ext/view/StoEdit.view.xml` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/ext/view/StoEdit.view.xml) |
| `webapp/ext/view/Upload.view.xml` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/ext/view/Upload.view.xml) |
| `webapp/i18n/i18n.properties` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/i18n/i18n.properties) |
| `webapp/index.html` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/index.html) |
| `webapp/manifest.json` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/manifest.json) |
| `webapp/template/Template.js` | [open](https://github.com/sap-cloud-lab/sap-extensibility-explorer/blob/main/docs/developer-accelerators/source/sto-mass-upload/webapp/template/Template.js) |

# Appendix B — Demo

[`demo-01-sto-mass-upload.mp4`](../../assets/working-examples/rap-apps/demo-01-sto-mass-upload.mp4)
