@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload - state / region (search help)'
@ObjectModel.dataCategory: #VALUE_HELP
@ObjectModel.usageType: { serviceQuality: #A, sizeCategory: #S, dataClass: #CUSTOMIZING }
@Search.searchable: true
define view entity ZI_CFA_STOUPL_VhRegion
  as select from I_RegionText
{
      @Search.defaultSearchElement: true
  key Country,
      @Search.defaultSearchElement: true
  key Region,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      RegionName
}
where Language = $session.system_language
