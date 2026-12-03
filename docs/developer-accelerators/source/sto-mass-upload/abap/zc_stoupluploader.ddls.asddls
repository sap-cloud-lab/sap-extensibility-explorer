@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'STO upload - uploader names'
define view entity ZC_STOUplUploader
  as select distinct from zstoupl_itm as itm
    inner join I_User as usr on usr.UserID = itm.created_by
{
  key usr.UserID          as UserID,
      usr.UserDescription as UserName
}
