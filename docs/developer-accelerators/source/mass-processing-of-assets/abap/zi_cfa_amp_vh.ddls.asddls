@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Asset mass processing - value helps'
@Metadata.ignorePropagatedAnnotations: true
@Search.searchable: true
@ObjectModel.usageType: { serviceQuality: #C, sizeCategory: #L, dataClass: #MASTER }
define view entity ZI_CFA_AMP_VH
  as select from I_CompanyCodeStdVH
{
  key cast( 'BUKRS' as abap.char(10) )                   as Kind,
  @Search.defaultSearchElement: true
  @Search.fuzzinessThreshold: 0.8
  key cast( CompanyCode as abap.char(40) )               as Code,
  key cast( '' as abap.char(40) )                        as Code2,
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.7
      cast( CompanyCodeName as abap.char(80) )           as Name
}
union all select from I_AssetClassText
{
  key cast( 'ANLKL' as abap.char(10) )                   as Kind,
  key cast( AssetClass as abap.char(40) )                as Code,
  key cast( '' as abap.char(40) )                        as Code2,
      cast( AssetClassName as abap.char(80) )            as Name
}
where Language = $session.system_language
union all select from I_FixedAsset
{
  key cast( 'ANLN1' as abap.char(10) )                   as Kind,
  key cast( MasterFixedAsset as abap.char(40) )          as Code,
  key cast( CompanyCode as abap.char(40) )               as Code2,
      cast( FixedAssetDescription as abap.char(80) )     as Name
}
where FixedAsset = '0000'
union all select from I_CostCenterText
{
  key cast( 'KOSTL' as abap.char(10) )                   as Kind,
  key cast( CostCenter as abap.char(40) )                as Code,
  key cast( CompanyCode as abap.char(40) )               as Code2,
      cast( CostCenterName as abap.char(80) )            as Name
}
where ControllingArea = 'A000' and Language = $session.system_language
  and ValidityStartDate <= $session.system_date and ValidityEndDate >= $session.system_date
union all select from I_ProfitCenterText
{
  key cast( 'PRCTR' as abap.char(10) )                   as Kind,
  key cast( ProfitCenter as abap.char(40) )              as Code,
  key cast( '' as abap.char(40) )                        as Code2,
      cast( ProfitCenterName as abap.char(80) )          as Name
}
where ControllingArea = 'A000' and Language = $session.system_language
  and ValidityStartDate <= $session.system_date and ValidityEndDate >= $session.system_date
union all select from I_Plant
{
  key cast( 'WERKS' as abap.char(10) )                   as Kind,
  key cast( Plant as abap.char(40) )                     as Code,
  key cast( '' as abap.char(40) )                        as Code2,
      cast( PlantName as abap.char(80) )                 as Name
}
union all select from I_Location
{
  key cast( 'STORT' as abap.char(10) )                   as Kind,
  key cast( Location as abap.char(40) )                  as Code,
  key cast( Plant as abap.char(40) )                     as Code2,
      cast( LocationName as abap.char(80) )              as Name
}
union all select from I_FunctionalAreaText
{
  key cast( 'FKBER' as abap.char(10) )                   as Kind,
  key cast( FunctionalArea as abap.char(40) )            as Code,
  key cast( '' as abap.char(40) )                        as Code2,
      cast( FunctionalAreaName as abap.char(80) )        as Name
}
where Language = $session.system_language
