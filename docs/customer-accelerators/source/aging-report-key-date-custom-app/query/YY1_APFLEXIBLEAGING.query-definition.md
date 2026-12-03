# Query definition — YY1_APFLEXIBLEAGING (AP aging with a key date)

Build sheet for the Custom Analytical Query. Enter these values exactly; the
names on the left are the field labels in the Custom Analytical Queries app.

## General

| Setting | Value |
|---|---|
| Query name | `YY1_APFLEXIBLEAGING` (any `YY1_` name; keep it customer-neutral) |
| Description | AP Aging Analysis with Key Date (the reference build kept SAP's text "Aging Analysis Smart Business App"; the description is the report header, so a clear one helps users) |
| Data source | The SAP AP flexible aging analytical model, i.e. the data source that SAP's own aging query `C_APFLEXIBLEAGING` (app F1733) reads |
| Generated OData service | `YY1_APFLEXIBLEAGING_CDS` (created automatically on publish) |

## Parameters (Variables)

| Parameter | Label in the report | Mandatory | Ready for input | Default |
|---|---|---|---|---|
| P_KeyDate | Key Date (shows as `P_KEYDATE` unless relabelled) | Yes | **Yes** | none — users must enter a date |
| P_AgingGridMeasureInDays | Width of Aging Grid | Yes | Yes | 30 |
| P_NumberOfAgingGridColumns | Number of Aging Grid | Yes | Yes | 4 |
| P_DisplayCurrency | Display Currency | Yes | Yes | the customer's reporting currency (set it — see Values to Change) |
| P_ExchangeRateType | Exchange Rate Type | Yes | Yes | M |

The whole accelerator rests on the first row. In SAP's query the key date is
`P_DateFunction`, a date function that always resolves to today. In this query
the key date is a plain date parameter that the user types.

## Rows, columns and free characteristics

| Area | Field | Notes |
|---|---|---|
| Rows (initial layout) | none | users add Aging Grid, Supplier or Company Code |
| Columns | Measures | the three measures below |
| Free characteristics | Aging Grid, Company Code, Supplier, Supplier Acct Group, G/L Account, Chart of Accounts, Special G/L, Document Status, Transaction Currency, Display Currency, Exchange Rate Type | all 11 dimensions of the data source, with text where one exists |

## Measures

| Measure | Label |
|---|---|
| AmountInDisplayCurrency_E | Amount in Displ.Crcy |
| TotalNotOvrdAmtInDspCrcy | Not Overdue Amount |
| TotalOverdueAmtInDspCrcy_E | Overdue Amount |

## Filters

None are fixed in the query. Keep it that way, so the same query serves every
company code; users filter Company Code or Supplier at run time.

## Checks after publishing

1. Run `scripts/01-query-keydate-check.js` in the launchpad console:
   `customHasKeyDateInput: true`, `sameDimensions: true`, `sameMeasures: true`.
2. Open the query from the Custom Analytical Queries app preview, enter today's
   date and compare the total with app F1733 for the same currency and rate type.
