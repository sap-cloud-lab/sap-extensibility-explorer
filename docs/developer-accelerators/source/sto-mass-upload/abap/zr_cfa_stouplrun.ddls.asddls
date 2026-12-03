@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'IH&S STO upload run'
define root view entity ZR_CFA_STOUplRun
  as select from zcfa_stoupl_run
  composition [0..*] of ZR_CFA_STOUplItem as _Item
{
  key run_uuid              as RunUuid,
      run_id                as RunId,
      file_name             as FileName,
      @Semantics.mimeType: true
      mime_type             as MimeType,
      @Semantics.largeObject: { mimeType: 'MimeType',
                                fileName: 'FileName',
                                acceptableMimeTypes: [ 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ],
                                contentDispositionPreference: #ATTACHMENT }
      attachment            as Attachment,
      status                as Status,
      cast( case status when 'C' then 3
                        when 'P' then 3
                        when 'E' then 1
                        when 'X' then 2
                        when 'Q' then 2
                        else 0 end as abap.int1 ) as StatusCriticality,
      cast( case status when 'N' then 'New'
                        when 'Q' then 'Processing'
                        when 'C' then 'Checked - OK'
                        when 'E' then 'Has errors'
                        when 'X' then 'Partly posted'
                        when 'P' then 'Posted'
                        else 'New' end as abap.char(20) ) as StatusName,
      job_mode              as JobMode,
      total_lines           as TotalLines,
      ok_lines              as OkLines,
      warning_lines         as WarningLines,
      error_lines           as ErrorLines,
      posted_lines          as PostedLines,
      sto_count             as StoCount,
      status_text           as StatusText,
      processed_at          as ProcessedAt,
      @Semantics.user.createdBy: true
      created_by            as CreatedBy,
      @Semantics.systemDateTime.createdAt: true
      created_at            as CreatedAt,
      @Semantics.user.localInstanceLastChangedBy: true
      last_changed_by       as LastChangedBy,
      @Semantics.systemDateTime.lastChangedAt: true
      last_changed_at       as LastChangedAt,
      @Semantics.systemDateTime.localInstanceLastChangedAt: true
      local_last_changed_at as LocalLastChangedAt,
      _Item
}
