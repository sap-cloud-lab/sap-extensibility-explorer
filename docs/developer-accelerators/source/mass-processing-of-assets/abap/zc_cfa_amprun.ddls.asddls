@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Asset mass processing - upload'
@Metadata.ignorePropagatedAnnotations: true
define root view entity ZC_CFA_AmpRun
  provider contract transactional_query
  as projection on ZR_CFA_AmpRun
{
  key RunUuid,
      Process,
      RunId,
      FileName,
      MimeType,
      Attachment,
      Status,
      StatusCriticality,
      StatusName,
      TotalLines,
      OkLines,
      WarningLines,
      ErrorLines,
      PostedLines,
      FailedLines,
      FieldsUsed,
      SimulatedAt,
      CreatedBy,
      CreatedAt,
      LastChangedBy,
      LastChangedAt,
      LocalLastChangedAt,
      _Item : redirected to composition child ZC_CFA_AmpItem
}
