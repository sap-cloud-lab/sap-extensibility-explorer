@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Asset mass processing - message'
define view entity ZR_CFA_AmpMsg
  as select from zcfa_amp_msg
  association to parent ZR_CFA_AmpItem as _Item on $projection.ItemUuid = _Item.ItemUuid
  association [1..1] to ZR_CFA_AmpRun as _Run on $projection.RunUuid = _Run.RunUuid
{
  key msg_uuid   as MsgUuid,
      run_uuid   as RunUuid,
      item_uuid  as ItemUuid,
      line_no    as LineNumber,
      source     as Source,
      severity   as Severity,
      field_name as FieldName,
      msgid      as MessageId,
      msgno      as MessageNumber,
      text       as MessageText,
      sort_no    as SortNo,
      @Semantics.systemDateTime.createdAt: true
      created_at as CreatedAt,
      _Item,
      _Run
}
