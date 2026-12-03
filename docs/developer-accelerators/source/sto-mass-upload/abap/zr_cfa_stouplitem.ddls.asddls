@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'IH&S STO upload line'
define view entity ZR_CFA_STOUplItem
  as select from zcfa_stoupl_itm
  association to parent ZR_CFA_STOUplRun as _Run on $projection.RunUuid = _Run.RunUuid
{
  key item_uuid             as ItemUuid,
      run_uuid              as RunUuid,
      row_no                as RowNo,
      seq_no                as SequenceNo,
      order_type            as OrderType,
      product               as Product,
      plant                 as Plant,
      purch_group           as PurchasingGroup,
      po_qty                as POQuantity,
      gi_qty                as GIQuantity,
      cost_center           as CostCenter,
      wbs_element           as WBSElement,
      item_text             as ItemText,
      gl_account            as GLAccount,
      status                as Status,
      cast( case status when 'S' then 3
                        when 'P' then 3
                        when 'W' then 2
                        when 'R' then 2
                        when 'E' then 1
                        else 0 end as abap.int1 ) as StatusCriticality,
      cast( case status when 'S' then 'Checked - OK'
                        when 'W' then 'OK with warning'
                        when 'E' then 'Error'
                        when 'P' then 'Posted'
                        when 'Q' then 'Processing'
                        when 'R' then 'Queued for posting'
                        else 'Not checked' end as abap.char(20) ) as StatusName,
      message               as Message,
      derived_pgrp          as DerivedPurchasingGroup,
      sto                   as StockTransportOrder,
      sto_item              as StockTransportOrderItem,
      @Semantics.user.createdBy: true
      created_by            as CreatedBy,
      @Semantics.systemDateTime.createdAt: true
      created_at            as CreatedAt,
      @Semantics.user.localInstanceLastChangedBy: true
      last_changed_by       as LastChangedBy,
      @Semantics.systemDateTime.lastChangedAt: true
      last_changed_at       as LastChangedAt,
      @Semantics.systemDateTime.localInstanceLastChangedAt: true
      local_last_changed_at as LocalLastChangedAt,
      dlv_name1             as DeliveryName1,
      dlv_name2             as DeliveryName2,
      dlv_street            as DeliveryStreet,
      dlv_house_no          as DeliveryHouseNumber,
      dlv_city              as DeliveryCity,
      dlv_postcode          as DeliveryPostalCode,
      dlv_region            as DeliveryRegion,
      dlv_country           as DeliveryCountry,
      _Run
}
