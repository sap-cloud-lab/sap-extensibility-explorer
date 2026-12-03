@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Asset mass processing - message'
@Metadata.ignorePropagatedAnnotations: true
define view entity ZC_AmpMsg
  as projection on ZR_AmpMsg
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
      _Item : redirected to parent ZC_AmpItem,
      _Run  : redirected to ZC_AmpRun
}
