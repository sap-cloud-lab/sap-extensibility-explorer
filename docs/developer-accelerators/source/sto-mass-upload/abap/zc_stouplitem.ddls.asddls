@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload line'
@Metadata.allowExtensions: true
@Search.searchable: true
define view entity ZC_STOUplItem
  as projection on ZR_STOUplItem
{
  key ItemUuid,
      RunUuid,
      RowNo,
      @Search.defaultSearchElement: true
      SequenceNo,
      OrderType,
      @Search.defaultSearchElement: true
      Product,
      @Search.defaultSearchElement: true
      Plant,
      PurchasingGroup,
      POQuantity,
      GIQuantity,
      CostCenter,
      WBSElement,
      ItemText,
      GLAccount,
      Status,
      StatusCriticality,
      StatusName,
      Message,
      DerivedPurchasingGroup,
      @Search.defaultSearchElement: true
      StockTransportOrder,
      StockTransportOrderItem,
      CreatedBy,
      CreatedAt,
      LastChangedBy,
      LastChangedAt,
      LocalLastChangedAt,
      DeliveryName1,
      DeliveryName2,
      DeliveryStreet,
      DeliveryHouseNumber,
      DeliveryCity,
      DeliveryPostalCode,
      DeliveryRegion,
      DeliveryCountry,
      _Run : redirected to parent ZC_STOUplRun
}
