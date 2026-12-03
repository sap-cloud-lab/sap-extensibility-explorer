@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'IH&S STO upload - plant to purch. group'
define root view entity ZR_CFA_STOUplPGMap
  as select from zcfa_stoupl_pgm
{
  key map_uuid              as MapUuid,
      plant                 as Plant,
      purch_group           as PurchasingGroup,
      is_default            as IsDefault,
      plant_name            as PlantName,
      pgrp_name             as PurchasingGroupName,
      @Semantics.user.createdBy: true
      created_by            as CreatedBy,
      @Semantics.systemDateTime.createdAt: true
      created_at            as CreatedAt,
      @Semantics.user.localInstanceLastChangedBy: true
      last_changed_by       as LastChangedBy,
      @Semantics.systemDateTime.lastChangedAt: true
      last_changed_at       as LastChangedAt,
      @Semantics.systemDateTime.localInstanceLastChangedAt: true
      local_last_changed_at as LocalLastChangedAt
}
