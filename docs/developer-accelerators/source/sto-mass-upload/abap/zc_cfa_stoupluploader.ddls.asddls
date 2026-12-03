@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'IH&S STO upload - uploader names'
define view entity ZC_CFA_STOUplUploader
  as select distinct from zcfa_stoupl_itm as itm
    inner join I_User as usr on usr.UserID = itm.created_by
{
  key usr.UserID          as UserID,
      usr.UserDescription as UserName
}
