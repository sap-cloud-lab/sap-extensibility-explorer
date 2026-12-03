@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload - cost center (search help)'
@ObjectModel.dataCategory: #VALUE_HELP
@ObjectModel.usageType: { serviceQuality: #C, sizeCategory: #M, dataClass: #MASTER }
@Search.searchable: true
define view entity ZI_CFA_STOUPL_VhCostCtr
  as select from I_CostCenter as c
    left outer join I_CostCenterText as t on  t.ControllingArea = c.ControllingArea
                                          and t.CostCenter      = c.CostCenter
                                          and t.ValidityEndDate = c.ValidityEndDate
                                          and t.Language        = $session.system_language
{
      @Search.defaultSearchElement: true
      @EndUserText.label: 'Cost Center'
  key c.CostCenter,
      @EndUserText.label: 'Controlling Area'
  key c.ControllingArea,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @EndUserText.label: 'Name'
      t.CostCenterName,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @EndUserText.label: 'Description'
      t.CostCenterDescription,
      @EndUserText.label: 'Company Code'
      c.CompanyCode
}
where c.CompanyCode       =  '2000'
  and c.ValidityStartDate <= $session.system_date
  and c.ValidityEndDate   >= $session.system_date
