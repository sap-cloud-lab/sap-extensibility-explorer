@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Asset mass processing - upload'
define root view entity ZR_CFA_AmpRun
  as select from zcfa_amp_run
  composition [0..*] of ZR_CFA_AmpItem as _Item
{
  key run_uuid              as RunUuid,
      process               as Process,
      run_id                as RunId,
      file_name             as FileName,
      @Semantics.mimeType: true
      mime_type             as MimeType,
      @Semantics.largeObject: { mimeType: 'MimeType', fileName: 'FileName', contentDispositionPreference: #ATTACHMENT }
      attachment            as Attachment,
      status                as Status,
      cast( case status when 'P' then 3 when 'S' then 3 when 'E' then 1 when 'X' then 2 else 0 end as abap.int1 ) as StatusCriticality,
      cast( case status when 'N' then 'Not simulated' when 'S' then 'Ready to post' when 'E' then 'Has errors'
                        when 'X' then 'Partly posted' when 'P' then 'Posted' else 'New' end as abap.char(20) ) as StatusName,
      total_lines           as TotalLines,
      ok_lines              as OkLines,
      warning_lines         as WarningLines,
      error_lines           as ErrorLines,
      posted_lines          as PostedLines,
      failed_lines          as FailedLines,
      fields_used           as FieldsUsed,
      simulated_at          as SimulatedAt,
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
