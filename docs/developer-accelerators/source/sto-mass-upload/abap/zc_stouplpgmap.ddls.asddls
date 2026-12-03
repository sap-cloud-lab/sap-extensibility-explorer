@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload - plant to purch. group'
@Metadata.allowExtensions: true
@Search.searchable: true
define root view entity ZC_STOUplPGMap
  provider contract transactional_query
  as projection on ZR_STOUplPGMap
{
  key MapUuid,
      @Search.defaultSearchElement: true
      Plant,
      @Search.defaultSearchElement: true
      PurchasingGroup,
      IsDefault,
      @Search.defaultSearchElement: true
      PlantName,
      PurchasingGroupName,
      CreatedBy,
      CreatedAt,
      LastChangedBy,
      LastChangedAt,
      LocalLastChangedAt
}
