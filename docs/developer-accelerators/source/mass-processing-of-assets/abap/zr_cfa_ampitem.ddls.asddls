@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Asset mass processing - line'
define view entity ZR_CFA_AmpItem
  as select from zcfa_amp_itm
  association to parent ZR_CFA_AmpRun as _Run on $projection.RunUuid = _Run.RunUuid
  composition [0..*] of ZR_CFA_AmpMsg as _Message
{
  key item_uuid             as ItemUuid,
      run_uuid              as RunUuid,
      line_no               as LineNumber,
      company_code          as CompanyCode,
      master_asset          as MasterFixedAsset,
      sub_asset             as FixedAsset,
      asset_class           as AssetClass,
      asset_text            as AssetText,
      status                as Status,
      cast( case status when 'P' then 3 when 'R' then 3 when 'W' then 2 when 'E' then 1 when 'F' then 1 else 0 end as abap.int1 ) as StatusCriticality,
      cast( case status when 'R' then 'Ready to post' when 'W' then 'Ready - warnings' when 'E' then 'Error'
                        when 'P' then 'Posted' when 'F' then 'Post failed' else 'Not simulated' end as abap.char(20) ) as StatusName,
      msg_summary           as MessageSummary,
      payload               as Payload,
      before_vals           as BeforeValues,
      result_doc            as ResultDocument,
      posted_by             as PostedBy,
      posted_at             as PostedAt,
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
      _Run,
      _Message
}
