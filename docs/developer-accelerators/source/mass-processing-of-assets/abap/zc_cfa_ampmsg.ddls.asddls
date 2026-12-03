@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Asset mass processing - message'
@Metadata.ignorePropagatedAnnotations: true
define view entity ZC_CFA_AmpMsg
  as projection on ZR_CFA_AmpMsg
{
  key MsgUuid,
      RunUuid,
      ItemUuid,
      LineNumber,
      Source,
      Severity,
      FieldName,
      MessageId,
      MessageNumber,
      MessageText,
      SortNo,
      CreatedAt,
      _Item : redirected to parent ZC_CFA_AmpItem,
      _Run  : redirected to ZC_CFA_AmpRun
}
