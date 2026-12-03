@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload - plant (search help)'
@ObjectModel.dataCategory: #VALUE_HELP
@ObjectModel.usageType: { serviceQuality: #A, sizeCategory: #S, dataClass: #CUSTOMIZING }
@Search.searchable: true
define view entity ZI_CFA_STOUPL_VhPlant
  as select from I_Plant
{
      @Search.defaultSearchElement: true
      @EndUserText.label: 'Plant'
  key Plant,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @EndUserText.label: 'Plant Name'
      PlantName
}
