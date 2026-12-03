@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload - product by plant (search help)'
@ObjectModel.dataCategory: #VALUE_HELP
@ObjectModel.usageType: { serviceQuality: #C, sizeCategory: #L, dataClass: #MASTER }
@Search.searchable: true
define view entity ZI_CFA_STOUPL_VhProd
  as select from I_ProductPlantBasic as pp
    inner join   I_Product            as p on p.Product = pp.Product
    left outer join I_ProductDescription as d on  d.Product  = pp.Product
                                              and d.Language = $session.system_language
{
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @EndUserText.label: 'Product'
  key pp.Product,
      @Search.defaultSearchElement: true
      @EndUserText.label: 'Plant'
  key pp.Plant,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @EndUserText.label: 'Description'
      d.ProductDescription,
      @EndUserText.label: 'Base Unit'
      p.BaseUnit,
      @EndUserText.label: 'Product Type'
      p.ProductType,
      @EndUserText.label: 'Purchasing Group'
      pp.PurchasingGroup,
      @EndUserText.label: 'Consumable'
      pp.YY1_ConsumptionIndicat_PLT as ConsumableIndicator
}
where pp.IsMarkedForDeletion = ''
