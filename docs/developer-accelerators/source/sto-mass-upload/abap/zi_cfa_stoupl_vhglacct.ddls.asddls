@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload - G/L account (search help)'
@ObjectModel.dataCategory: #VALUE_HELP
@ObjectModel.usageType: { serviceQuality: #C, sizeCategory: #M, dataClass: #MASTER }
@Search.searchable: true
define view entity ZI_CFA_STOUPL_VhGlAcct
  as select from I_GLAccountInCompanyCode as g
    inner join   I_CompanyCode            as cc on cc.CompanyCode = g.CompanyCode
    left outer join I_GLAccountText       as t  on  t.ChartOfAccounts = cc.ChartOfAccounts
                                                and t.GLAccount       = g.GLAccount
                                                and t.Language        = $session.system_language
{
      @Search.defaultSearchElement: true
      @EndUserText.label: 'G/L Account'
  key g.GLAccount,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @EndUserText.label: 'Name'
      t.GLAccountName,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @EndUserText.label: 'Long Name'
      t.GLAccountLongName
}
where g.CompanyCode = '2000'
