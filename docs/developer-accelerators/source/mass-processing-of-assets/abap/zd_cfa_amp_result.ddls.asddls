@EndUserText.label: 'Asset mass processing - post result'
define abstract entity ZD_CFA_AMP_RESULT
{
  Status         : abap.char(1);
  ResultDocument : abap.char(40);
  Messages       : abap.string(0);
}
