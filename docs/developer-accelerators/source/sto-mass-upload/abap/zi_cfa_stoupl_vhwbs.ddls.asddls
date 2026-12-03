@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload - WBS element (search help)'
@ObjectModel.dataCategory: #VALUE_HELP
@ObjectModel.usageType: { serviceQuality: #C, sizeCategory: #L, dataClass: #MASTER }
@Search.searchable: true
define view entity ZI_CFA_STOUPL_VhWbs
  as select from I_EnterpriseProjectElement
{
      @Search.defaultSearchElement: true
      @EndUserText.label: 'WBS Element'
  key ProjectElement            as WBSElement,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @EndUserText.label: 'Description'
      ProjectElementDescription as WBSDescription,
      @EndUserText.label: 'Status'
      ProcessingStatus,
      @EndUserText.label: 'Company Code'
      CompanyCode
}
where CompanyCode = '2000'
