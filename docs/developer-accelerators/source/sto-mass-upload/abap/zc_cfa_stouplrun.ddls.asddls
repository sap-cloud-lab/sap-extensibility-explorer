@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'IH&S STO upload run'
@Metadata.allowExtensions: true
@Search.searchable: true
@ObjectModel.semanticKey: [ 'RunId' ]
define root view entity ZC_CFA_STOUplRun
  provider contract transactional_query
  as projection on ZR_CFA_STOUplRun
{
  key RunUuid,
      @Search.defaultSearchElement: true
      RunId,
      @Search.defaultSearchElement: true
      FileName,
      MimeType,
      Attachment,
      Status,
      StatusCriticality,
      StatusName,
      JobMode,
      TotalLines,
      OkLines,
      WarningLines,
      ErrorLines,
      PostedLines,
      StoCount,
      StatusText,
      ProcessedAt,
      @Search.defaultSearchElement: true
      CreatedBy,
      CreatedAt,
      LastChangedBy,
      LastChangedAt,
      LocalLastChangedAt,
      _Item : redirected to composition child ZC_CFA_STOUplItem
}
