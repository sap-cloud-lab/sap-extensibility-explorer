@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'IH&S STO upload - SAP messages'
define view entity ZC_CFA_STOUplMsg
  as select from zcfa_stoupl_msg
{
  key msg_uuid   as MessageUuid,
      run_uuid   as RunUuid,
      seq_no     as SequenceNo,
      row_no     as RowNo,
      item_no    as ItemNo,
      kind       as Kind,
      severity   as Severity,
      msgid      as MessageId,
      msgno      as MessageNumber,
      text       as MessageText,
      sort_no    as SortNo,
      created_at as CreatedAt
}
