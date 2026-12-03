@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Asset mass processing - line'
@Metadata.ignorePropagatedAnnotations: true
define view entity ZC_CFA_AmpItem
  as projection on ZR_CFA_AmpItem
{
  key ItemUuid,
      RunUuid,
      LineNumber,
      CompanyCode,
      MasterFixedAsset,
      FixedAsset,
      AssetClass,
      AssetText,
      Status,
      StatusCriticality,
      StatusName,
      MessageSummary,
      Payload,
      BeforeValues,
      ResultDocument,
      PostedBy,
      PostedAt,
      CreatedBy,
      CreatedAt,
      LastChangedBy,
      LastChangedAt,
      LocalLastChangedAt,
      _Run     : redirected to parent ZC_CFA_AmpRun,
      _Message : redirected to composition child ZC_CFA_AmpMsg
}
