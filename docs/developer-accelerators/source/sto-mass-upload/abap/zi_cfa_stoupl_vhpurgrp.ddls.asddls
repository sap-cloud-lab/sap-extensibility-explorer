@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload - purchasing group (search help)'
@ObjectModel.dataCategory: #VALUE_HELP
@ObjectModel.usageType: { serviceQuality: #A, sizeCategory: #S, dataClass: #CUSTOMIZING }
@Search.searchable: true
define view entity ZI_CFA_STOUPL_VhPurGrp
  as select from I_PurchasingGroup
{
      @Search.defaultSearchElement: true
      @EndUserText.label: 'Purchasing Group'
  key PurchasingGroup,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @EndUserText.label: 'Name'
      PurchasingGroupName
}
