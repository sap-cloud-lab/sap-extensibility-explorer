CLASS zcl_cfa_amp_check DEFINITION
  PUBLIC
  FINAL
  CREATE PUBLIC.

  PUBLIC SECTION.
    TYPES:
      BEGIN OF ty_msg,
        severity TYPE c LENGTH 1,
        field    TYPE c LENGTH 40,
        msgid    TYPE c LENGTH 20,
        msgno    TYPE c LENGTH 3,
        text     TYPE c LENGTH 255,
      END OF ty_msg,
      tt_msg TYPE STANDARD TABLE OF ty_msg WITH EMPTY KEY,
      BEGIN OF ty_kv,
        k TYPE string,
        v TYPE string,
      END OF ty_kv,
      tt_kv TYPE STANDARD TABLE OF ty_kv WITH EMPTY KEY,
      BEGIN OF ty_line,
        item_uuid    TYPE sysuuid_x16,
        line_no      TYPE i,
        payload      TYPE string,
        company_code TYPE c LENGTH 4,
        master_asset TYPE c LENGTH 12,
        sub_asset    TYPE c LENGTH 4,
        asset_class  TYPE c LENGTH 8,
        asset_text   TYPE c LENGTH 50,
        status       TYPE c LENGTH 1,
        summary      TYPE c LENGTH 255,
        before       TYPE string,
        msgs         TYPE tt_msg,
      END OF ty_line,
      tt_line TYPE STANDARD TABLE OF ty_line WITH EMPTY KEY.

    METHODS run
      IMPORTING iv_process TYPE csequence
      CHANGING  ct_lines   TYPE tt_line.

    CLASS-METHODS parse
      IMPORTING iv            TYPE string
      RETURNING VALUE(rt_kv)  TYPE tt_kv.

    CLASS-METHODS serialize
      IMPORTING it_kv         TYPE tt_kv
      RETURNING VALUE(rv)     TYPE string.

  PRIVATE SECTION.
    TYPES:
      BEGIN OF ty_cc,
        company_code TYPE c LENGTH 4,
        co_area      TYPE c LENGTH 4,
        currency     TYPE c LENGTH 5,
        fyv          TYPE c LENGTH 2,
        found        TYPE abap_bool,
      END OF ty_cc,
      tt_cc TYPE HASHED TABLE OF ty_cc WITH UNIQUE KEY company_code.

    DATA mt_cc      TYPE tt_cc.
    DATA mv_process TYPE string.
    DATA mt_seen    TYPE SORTED TABLE OF string WITH UNIQUE KEY table_line.
    DATA mt_msgs    TYPE tt_msg.
    DATA mt_kv      TYPE tt_kv.
    DATA mt_derived TYPE tt_kv.

    METHODS check_line CHANGING cs_line TYPE ty_line.
    METHODS add IMPORTING iv_sev TYPE c iv_field TYPE csequence OPTIONAL iv_text TYPE csequence.
    METHODS get IMPORTING iv_key TYPE csequence RETURNING VALUE(rv) TYPE string.
    METHODS has IMPORTING iv_key TYPE csequence RETURNING VALUE(rv) TYPE abap_bool.
    METHODS derive IMPORTING iv_key TYPE csequence iv_value TYPE csequence.
    METHODS company IMPORTING iv_cc TYPE csequence RETURNING VALUE(rs) TYPE ty_cc.
    METHODS to_date IMPORTING iv TYPE csequence RETURNING VALUE(rv) TYPE d.
    METHODS is_date IMPORTING iv TYPE csequence RETURNING VALUE(rv) TYPE abap_bool.
    METHODS is_number IMPORTING iv TYPE csequence RETURNING VALUE(rv) TYPE abap_bool.
    METHODS num IMPORTING iv TYPE csequence RETURNING VALUE(rv) TYPE decfloat34.
    METHODS fmt IMPORTING iv TYPE any RETURNING VALUE(rv) TYPE string.
    METHODS fmt_date IMPORTING iv TYPE d RETURNING VALUE(rv) TYPE string.
    METHODS check_values IMPORTING is_cc TYPE ty_cc iv_date TYPE d.
    METHODS fiscal_year IMPORTING iv_fyv TYPE csequence iv_date TYPE d RETURNING VALUE(rv) TYPE string.
ENDCLASS.



CLASS zcl_cfa_amp_check IMPLEMENTATION.

  METHOD parse.
    SPLIT iv AT cl_abap_char_utilities=>newline INTO TABLE DATA(lt_rows).
    LOOP AT lt_rows INTO DATA(lv_row).
      FIND FIRST OCCURRENCE OF '=' IN lv_row MATCH OFFSET DATA(lv_off).
      IF sy-subrc <> 0.
        CONTINUE.
      ENDIF.
      DATA(lv_k) = condense( val = substring( val = lv_row len = lv_off ) ).
      DATA(lv_v) = substring( val = lv_row off = lv_off + 1 ).
      REPLACE ALL OCCURRENCES OF cl_abap_char_utilities=>cr_lf(1) IN lv_v WITH ''.
      IF lv_k IS NOT INITIAL.
        APPEND VALUE #( k = lv_k v = lv_v ) TO rt_kv.
      ENDIF.
    ENDLOOP.
  ENDMETHOD.


  METHOD serialize.
    LOOP AT it_kv INTO DATA(ls).
      rv = rv && ls-k && '=' && ls-v && cl_abap_char_utilities=>newline.
    ENDLOOP.
  ENDMETHOD.


  METHOD run.
    mv_process = to_upper( iv_process ).
    CLEAR mt_seen.
    LOOP AT ct_lines ASSIGNING FIELD-SYMBOL(<l>).
      CLEAR: mt_msgs, mt_derived.
      mt_kv = parse( <l>-payload ).
      TRY.
          check_line( CHANGING cs_line = <l> ).
        CATCH cx_root INTO DATA(lx).
          add( iv_sev = 'E' iv_text = |Check failed: { lx->get_text( ) }| ).
      ENDTRY.
      DATA(lv_e) = REDUCE i( INIT n = 0 FOR m IN mt_msgs WHERE ( severity = 'E' ) NEXT n = n + 1 ).
      DATA(lv_w) = REDUCE i( INIT n = 0 FOR m IN mt_msgs WHERE ( severity = 'W' ) NEXT n = n + 1 ).
      <l>-status = COND #( WHEN lv_e > 0 THEN 'E' WHEN lv_w > 0 THEN 'W' ELSE 'R' ).
      DATA(lv_first) = VALUE string( ).
      LOOP AT mt_msgs INTO DATA(ls_m) WHERE severity = 'E'.
        lv_first = ls_m-text. EXIT.
      ENDLOOP.
      IF lv_first IS INITIAL.
        LOOP AT mt_msgs INTO ls_m WHERE severity = 'W'.
          lv_first = ls_m-text. EXIT.
        ENDLOOP.
      ENDIF.
      <l>-summary = COND #( WHEN lv_e > 0 AND lv_w > 0 THEN |{ lv_e } error(s), { lv_w } warning(s): { lv_first }|
                            WHEN lv_e > 0 THEN |{ lv_e } error(s): { lv_first }|
                            WHEN lv_w > 0 THEN |{ lv_w } warning(s): { lv_first }|
                            ELSE 'Ready to post' ).
      <l>-msgs = mt_msgs.
      LOOP AT mt_derived INTO DATA(ls_d).
        <l>-before = <l>-before && '~' && ls_d-k && '=' && ls_d-v && cl_abap_char_utilities=>newline.
      ENDLOOP.
    ENDLOOP.
  ENDMETHOD.


  METHOD check_line.
    DATA ls_dl TYPE zi_cfa_amp_assetdl.
    DATA lv_ma TYPE c LENGTH 12.
    DATA lv_sa TYPE c LENGTH 4.

    cs_line-company_code = to_upper( get( |CompanyCode| ) ).
    lv_ma = get( |MasterFixedAsset| ).
    lv_sa = get( |FixedAsset| ).
    IF lv_ma IS NOT INITIAL.
      lv_ma = |{ lv_ma ALPHA = IN }|.
    ENDIF.
    IF lv_sa IS INITIAL.
      lv_sa = '0000'.
    ENDIF.
    lv_sa = |{ lv_sa ALPHA = IN }|.
    cs_line-master_asset = lv_ma.
    cs_line-sub_asset    = lv_sa.

    IF cs_line-company_code IS INITIAL.
      add( iv_sev = 'E' iv_field = 'CompanyCode' iv_text = 'Company code is missing' ).
      RETURN.
    ENDIF.
    DATA(ls_cc) = company( cs_line-company_code ).
    IF ls_cc-found = abap_false.
      add( iv_sev = 'E' iv_field = 'CompanyCode' iv_text = |Company code { cs_line-company_code } does not exist| ).
      RETURN.
    ENDIF.

    DATA(lv_keydate) = cl_abap_context_info=>get_system_date( ).
    DATA(lv_postdate) = to_date( get( |PostingDate| ) ).
    IF lv_postdate IS NOT INITIAL.
      lv_keydate = lv_postdate.
    ENDIF.
    DATA(lv_vf) = to_date( get( |AssgmtValidFrom| ) ).
    IF lv_vf IS NOT INITIAL.
      lv_keydate = lv_vf.
    ENDIF.

    LOOP AT mt_kv INTO DATA(ls_kv) WHERE v IS NOT INITIAL.
      IF ls_kv-k CP '*Date' OR ls_kv-k CP '*ValidFrom'.
        IF is_date( ls_kv-v ) = abap_false.
          add( iv_sev = 'E' iv_field = ls_kv-k iv_text = |{ ls_kv-k }: "{ ls_kv-v }" is not a valid date (use dd/mm/yyyy)| ).
        ENDIF.
      ELSEIF ls_kv-k CP '*Amount*' OR ls_kv-k CP '*AmtIn*' OR ls_kv-k CP '*Percent*' OR ls_kv-k CP '*UsefulLife*'
          OR ls_kv-k CP '*Quantity*' OR ls_kv-k = 'ShiftOperationFactor' OR ls_kv-k CP 'Expired*'.
        IF is_number( ls_kv-v ) = abap_false.
          add( iv_sev = 'E' iv_field = ls_kv-k iv_text = |{ ls_kv-k }: "{ ls_kv-v }" is not a number| ).
        ENDIF.
      ENDIF.
    ENDLOOP.

    IF mv_process = 'CREATE'.
      cs_line-asset_class = to_upper( get( |AssetClass| ) ).
      cs_line-asset_text  = get( |FixedAssetDescription| ).
      IF cs_line-asset_class IS INITIAL.
        add( iv_sev = 'E' iv_field = 'AssetClass' iv_text = 'Asset class is missing' ).
      ELSE.
        SELECT SINGLE AssetClass FROM i_assetclass WHERE AssetClass = @cs_line-asset_class INTO @DATA(lv_cls).
        IF sy-subrc <> 0.
          add( iv_sev = 'E' iv_field = 'AssetClass' iv_text = |Asset class { cs_line-asset_class } does not exist| ).
        ENDIF.
      ENDIF.
      IF cs_line-asset_text IS INITIAL.
        add( iv_sev = 'E' iv_field = 'FixedAssetDescription' iv_text = 'Asset description is missing' ).
      ENDIF.
      IF lv_ma IS NOT INITIAL.
        SELECT SINGLE AssetClass FROM i_fixedasset
          WHERE CompanyCode = @cs_line-company_code AND MasterFixedAsset = @lv_ma AND FixedAsset = '0000'
          INTO @DATA(lv_maincls).
        IF sy-subrc <> 0.
          add( iv_sev = 'E' iv_field = 'MasterFixedAsset' iv_text = |Main asset { lv_ma ALPHA = OUT } does not exist - leave it blank to create a new main asset| ).
        ELSE.
          add( iv_sev = 'I' iv_field = 'MasterFixedAsset' iv_text = |A new sub-asset will be created under { lv_ma ALPHA = OUT }| ).
          IF cs_line-asset_class IS NOT INITIAL AND lv_maincls <> cs_line-asset_class.
            add( iv_sev = 'W' iv_field = 'AssetClass' iv_text = |Main asset is in class { lv_maincls }, the file says { cs_line-asset_class }| ).
          ENDIF.
        ENDIF.
      ENDIF.
      IF has( |AssetDepreciationArea| ) = abap_false AND
         ( has( |DepreciationKey| ) OR has( |PlannedUsefulLifeInYears| ) OR has( |DepreciationStartDate| ) ).
        derive( iv_key = 'AssetDepreciationArea' iv_value = '01' ).
      ENDIF.
      IF has( |Ledger| ) = abap_false AND has( |AssetCapitalizationDate| ).
        derive( iv_key = 'Ledger' iv_value = '0L' ).
      ENDIF.
      check_values( is_cc = ls_cc iv_date = COND #( WHEN lv_vf IS NOT INITIAL THEN lv_vf ELSE cl_abap_context_info=>get_system_date( ) ) ).
      RETURN.
    ENDIF.

    IF lv_ma IS INITIAL.
      add( iv_sev = 'E' iv_field = 'MasterFixedAsset' iv_text = 'Asset number is missing' ).
      RETURN.
    ENDIF.
    SELECT SINGLE * FROM zi_cfa_amp_assetdl( p_keydate = @lv_keydate ) "#EC CI_ALL_FIELDS_NEEDED
      WHERE CompanyCode = @cs_line-company_code AND MasterFixedAsset = @lv_ma AND FixedAsset = @lv_sa
      INTO @ls_dl.
    IF sy-subrc <> 0.
      add( iv_sev = 'E' iv_field = 'MasterFixedAsset'
           iv_text = |Asset { lv_ma ALPHA = OUT }-{ lv_sa ALPHA = OUT } does not exist in company code { cs_line-company_code }| ).
      RETURN.
    ENDIF.
    cs_line-asset_class = ls_dl-AssetClass.
    cs_line-asset_text  = ls_dl-FixedAssetDescription.
    DATA(lv_retired) = xsdbool( ls_dl-AssetDeactivationDate IS NOT INITIAL OR ls_dl-AssetLifecycleStatus = '5' ).

    DATA(lv_key) = |{ cs_line-company_code }/{ lv_ma }/{ lv_sa }|.
    INSERT lv_key INTO TABLE mt_seen.
    DATA(lv_dup) = xsdbool( sy-subrc <> 0 ).

    IF mv_process = 'CHANGE'.
      IF lv_dup = abap_true.
        add( iv_sev = 'W' iv_field = 'MasterFixedAsset' iv_text = 'This asset is on an earlier line too - both changes will be applied, in line order' ).
      ENDIF.
      IF lv_retired = abap_true.
        add( iv_sev = 'W' iv_field = 'MasterFixedAsset' iv_text = |Asset is deactivated (retired { fmt_date( ls_dl-AssetDeactivationDate ) })| ).
      ENDIF.

      DATA(lt_td) = VALUE string_table( ( |CostCenter| ) ( |WBSElementExternalID| ) ( |ProfitCenter| ) ( |Segment| ) ( |Plant| )
                                        ( |AssetLocation| ) ( |Room| ) ( |VehicleLicensePlateNumber| ) ( |TaxJurisdiction| )
                                        ( |BusinessPlace| ) ( |Fund| ) ( |GrantID| ) ( |FunctionalArea| ) ).
      DATA(lt_tb) = VALUE string_table( ( |DepreciationKey| ) ( |DepreciationProfile| ) ( |PlannedUsefulLifeInYears| )
                                        ( |PlannedUsefulLifeInPeriods| ) ( |VariableDeprPercent| ) ( |AcqnProdnCostScrapPercent| )
                                        ( |DeprCalcBaseValuePercent| ) ( |ShiftOperationFactor| ) ( |IsShutDown| )
                                        ( |ScrapAmountInCoCodeCrcy| ) ( |FixedAssetUsageObject| ) ( |AssetRevaluationIndex| ) ).
      DATA(lt_keys) = VALUE string_table( ( |CompanyCode| ) ( |MasterFixedAsset| ) ( |FixedAsset| ) ( |AssgmtValidFrom| )
                                          ( |DeprValidFrom| ) ( |AssetDepreciationArea| ) ( |Ledger| ) ).
      DATA(lv_changes) = 0.
      DATA(lv_same) = 0.
      DATA(lv_td) = abap_false.
      DATA(lv_tb) = abap_false.
      DATA(lv_today) = cl_abap_context_info=>get_system_date( ).
      LOOP AT mt_kv INTO ls_kv.
        IF line_exists( lt_keys[ table_line = ls_kv-k ] ).
          CONTINUE.
        ENDIF.
        ASSIGN COMPONENT ls_kv-k OF STRUCTURE ls_dl TO FIELD-SYMBOL(<old>).
        IF sy-subrc = 0.
          DATA(lv_old) = fmt( <old> ).
          cs_line-before = cs_line-before && ls_kv-k && '=' && lv_old && cl_abap_char_utilities=>newline.
          DATA(lv_new_cmp) = to_upper( condense( ls_kv-v ) ).
          DATA(lv_old_cmp) = to_upper( condense( lv_old ) ).
          IF is_number( lv_new_cmp ) = abap_true AND is_number( lv_old_cmp ) = abap_true
             AND lv_new_cmp IS NOT INITIAL AND lv_old_cmp IS NOT INITIAL.
            IF num( lv_new_cmp ) = num( lv_old_cmp ).
              lv_same += 1. CONTINUE.
            ENDIF.
          ELSEIF lv_new_cmp = lv_old_cmp.
            lv_same += 1. CONTINUE.
          ENDIF.
        ENDIF.
        lv_changes += 1.
        " only a real change to an account-assignment or depreciation field needs a period
        IF line_exists( lt_td[ table_line = ls_kv-k ] ).
          lv_td = abap_true.
        ENDIF.
        IF line_exists( lt_tb[ table_line = ls_kv-k ] ).
          lv_tb = abap_true.
        ENDIF.
      ENDLOOP.
      IF lv_changes = 0.
        add( iv_sev = 'W' iv_text = COND #( WHEN lv_same > 0 THEN 'Nothing to change - every value already matches SAP'
                                            ELSE 'No fields to change on this line' ) ).
      ENDIF.

      IF lv_td = abap_true.
        SELECT ValidityStartDate FROM i_fixedassetassgmt
          WHERE CompanyCode = @cs_line-company_code AND MasterFixedAsset = @lv_ma AND FixedAsset = @lv_sa
          INTO TABLE @DATA(lt_starts).
        IF lv_vf IS INITIAL.
          add( iv_sev = 'E' iv_field = 'AssgmtValidFrom'
               iv_text = 'Valid From is mandatory when cost centre, functional area, plant, location or another account-assignment field changes' ).
        ELSEIF lv_vf < lv_today.
          add( iv_sev = 'E' iv_field = 'AssgmtValidFrom'
               iv_text = |Valid From { fmt_date( lv_vf ) } is in the past - back-dating is not allowed| ).
        ELSEIF lv_vf IS INITIAL AND ls_dl-AssetCapitalizationDate IS NOT INITIAL.
          add( iv_sev = 'E' iv_field = 'AssgmtValidFrom'
               iv_text = |Asset has postings: SAP only accepts this as a new period. Enter Account Assignment Valid From (open fiscal year, after the last posting)| ).
        ELSEIF lv_vf IS INITIAL.
          derive( iv_key = 'AssgmtValidFrom' iv_value = fmt_date( ls_dl-AssgmtValidFrom ) ).
          derive( iv_key = 'AssgmtAction' iv_value = '02' ).
          add( iv_sev = 'I' iv_field = 'AssgmtValidFrom'
               iv_text = |No valid-from date: the current period (from { fmt_date( ls_dl-AssgmtValidFrom ) }) is overwritten| ).
        ELSEIF line_exists( lt_starts[ ValidityStartDate = lv_vf ] ).
          derive( iv_key = 'AssgmtAction' iv_value = '02' ).
          add( iv_sev = 'I' iv_field = 'AssgmtValidFrom' iv_text = |Updates the period that starts { fmt_date( lv_vf ) }| ).
        ELSE.
          derive( iv_key = 'AssgmtAction' iv_value = '01' ).
          add( iv_sev = 'I' iv_field = 'AssgmtValidFrom' iv_text = |New period from { fmt_date( lv_vf ) } - earlier periods keep their values| ).
          IF ls_dl-AssetCapitalizationDate IS NOT INITIAL AND lv_vf < ls_dl-AssetCapitalizationDate.
            add( iv_sev = 'W' iv_field = 'AssgmtValidFrom'
                 iv_text = |Valid-from { fmt_date( lv_vf ) } is before capitalisation { fmt_date( ls_dl-AssetCapitalizationDate ) }| ).
          ENDIF.
        ENDIF.
      ENDIF.

      IF lv_tb = abap_true OR has( |DepreciationStartDate| ) OR has( |SpecialDeprStartDate| ) OR has( |AssetOpgReadinessDate| )
         OR has( |DeprKeyChangeoverYear| ) OR has( |DeprKeyChangeoverPeriod| ).
        IF has( |AssetDepreciationArea| ) = abap_false.
          derive( iv_key = 'AssetDepreciationArea' iv_value = '01' ).
        ENDIF.
        IF ls_dl-AssetDepreciationArea IS INITIAL.
          add( iv_sev = 'E' iv_field = 'AssetDepreciationArea' iv_text = 'Asset has no depreciation terms in area 01 on that date' ).
        ENDIF.
      ENDIF.
      IF lv_tb = abap_true.
        DATA(lv_dvf) = to_date( get( |DeprValidFrom| ) ).
        SELECT ValidityStartDate FROM i_assetvaluationforledger
          WHERE CompanyCode = @cs_line-company_code AND MasterFixedAsset = @lv_ma AND FixedAsset = @lv_sa
            AND Ledger = '0L' AND AssetRealDepreciationArea = '01'
          INTO TABLE @DATA(lt_dstarts).
        IF lv_dvf IS INITIAL AND lv_tb = abap_true.
          add( iv_sev = 'E' iv_field = 'DeprValidFrom'
               iv_text = 'Valid From is mandatory when depreciation terms (key, useful life, ...) change' ).
        ELSEIF lv_dvf IS NOT INITIAL AND lv_dvf < lv_today AND lv_tb = abap_true.
          add( iv_sev = 'E' iv_field = 'DeprValidFrom'
               iv_text = |Depreciation Valid From { fmt_date( lv_dvf ) } is in the past - back-dating is not allowed| ).
        ELSEIF lv_dvf IS INITIAL.
          derive( iv_key = 'DeprValidFrom' iv_value = fmt_date( ls_dl-DeprValidFrom ) ).
          derive( iv_key = 'DeprAction' iv_value = '02' ).
        ELSEIF line_exists( lt_dstarts[ ValidityStartDate = lv_dvf ] ).
          derive( iv_key = 'DeprAction' iv_value = '02' ).
        ELSE.
          derive( iv_key = 'DeprAction' iv_value = '01' ).
          add( iv_sev = 'I' iv_field = 'DeprValidFrom' iv_text = |New depreciation terms from { fmt_date( lv_dvf ) }| ).
        ENDIF.
      ENDIF.
      IF has( |AssetCapitalizationDate| ) OR has( |AssetDeactivationDate| ).
        IF has( |Ledger| ) = abap_false.
          derive( iv_key = 'Ledger' iv_value = '0L' ).
        ENDIF.
        IF get( |AssetDeactivationDate| ) IS NOT INITIAL.
          add( iv_sev = 'W' iv_field = 'AssetDeactivationDate'
               iv_text = 'A deactivation date only flags the asset - to retire it with values use Asset Mass Retirement' ).
        ENDIF.
      ENDIF.
      " functional area against the cost centre's functional area on the valid-from date
      IF has( 'CostCenter' ) OR has( 'FunctionalArea' ).
        DATA lv_ccx TYPE c LENGTH 10.
        IF has( 'CostCenter' ).
          lv_ccx = to_upper( condense( get( 'CostCenter' ) ) ).
        ELSE.
          lv_ccx = ls_dl-CostCenter.
        ENDIF.
        lv_ccx = |{ lv_ccx ALPHA = IN }|.
        DATA lv_fax TYPE c LENGTH 16.
        IF has( 'FunctionalArea' ).
          lv_fax = to_upper( condense( get( 'FunctionalArea' ) ) ).
        ELSE.
          lv_fax = ls_dl-FunctionalArea.
        ENDIF.
        SELECT SINGLE FunctionalArea FROM i_costcenter
          WHERE ControllingArea = @ls_cc-co_area AND CostCenter = @lv_ccx
            AND ValidityStartDate <= @lv_keydate AND ValidityEndDate >= @lv_keydate
          INTO @DATA(lv_ccfa).
        IF sy-subrc = 0 AND lv_ccfa IS NOT INITIAL.
          IF lv_ccfa <> lv_fax.
            add( iv_sev = 'W' iv_field = 'FunctionalArea'
                 iv_text = |Functional area { lv_fax } differs from cost center { lv_ccx ALPHA = OUT } functional area { lv_ccfa }| ).
          ELSE.
            add( iv_sev = 'I' iv_field = 'FunctionalArea'
                 iv_text = |Functional area { lv_fax } matches cost center { lv_ccx ALPHA = OUT }| ).
          ENDIF.
        ENDIF.
      ENDIF.
      check_values( is_cc = ls_cc iv_date = lv_keydate ).
      RETURN.
    ENDIF.

    IF lv_retired = abap_true.
      add( iv_sev = 'E' iv_field = 'MasterFixedAsset'
           iv_text = |Asset is already retired (deactivated { fmt_date( ls_dl-AssetDeactivationDate ) })| ).
    ENDIF.
    IF lv_dup = abap_true.
      add( iv_sev = 'E' iv_field = 'MasterFixedAsset' iv_text = 'This asset is on an earlier line of the file - it would be posted twice' ).
    ENDIF.
    IF lv_postdate IS INITIAL.
      add( iv_sev = 'E' iv_field = 'PostingDate' iv_text = 'Posting date is missing' ).
      lv_postdate = cl_abap_context_info=>get_system_date( ).
    ENDIF.
    IF get( |DocumentDate| ) IS INITIAL.
      derive( iv_key = 'DocumentDate' iv_value = fmt_date( lv_postdate ) ).
    ENDIF.
    DATA(lv_valdate) = to_date( get( |AssetValueDate| ) ).
    IF lv_valdate IS INITIAL.
      lv_valdate = lv_postdate.
      derive( iv_key = 'AssetValueDate' iv_value = fmt_date( lv_postdate ) ).
    ENDIF.
    IF ls_dl-AssetCapitalizationDate IS NOT INITIAL AND lv_valdate < ls_dl-AssetCapitalizationDate.
      add( iv_sev = 'E' iv_field = 'AssetValueDate'
           iv_text = |Asset value date { fmt_date( lv_valdate ) } is before capitalisation { fmt_date( ls_dl-AssetCapitalizationDate ) }| ).
    ENDIF.
    IF ls_dl-AssetCapitalizationDate IS INITIAL.
      add( iv_sev = 'E' iv_field = 'MasterFixedAsset' iv_text = 'Asset is not capitalised - there is nothing to post against' ).
    ENDIF.
    DATA(lv_hdr) = get( |AccountingDocumentHeaderText| ).
    IF strlen( lv_hdr ) > 25.
      add( iv_sev = 'E' iv_field = 'AccountingDocumentHeaderText'
           iv_text = |Header text is { strlen( lv_hdr ) } characters - SAP allows 25| ).
    ENDIF.
    IF strlen( get( |DocumentItemText| ) ) > 50.
      add( iv_sev = 'E' iv_field = 'DocumentItemText' iv_text = 'Item text is longer than 50 characters' ).
    ENDIF.
    IF strlen( get( |DocumentReferenceID| ) ) > 16.
      add( iv_sev = 'E' iv_field = 'DocumentReferenceID' iv_text = 'Reference is longer than 16 characters' ).
    ENDIF.
    IF cs_line-asset_class CP 'ZLB*'.
      add( iv_sev = 'W' iv_field = 'MasterFixedAsset' iv_text = |Class { cs_line-asset_class } is a lease right-of-use asset - check this is intended| ).
    ENDIF.

    DATA(lv_fy_val) = fiscal_year( iv_fyv = ls_cc-fyv iv_date = lv_valdate ).
    DATA(lv_fy_cap) = COND string( WHEN ls_dl-AssetCapitalizationDate IS NOT INITIAL
                                   THEN fiscal_year( iv_fyv = ls_cc-fyv iv_date = ls_dl-AssetCapitalizationDate ) ).
    DATA(lv_yoa_exp) = COND string( WHEN lv_fy_cap IS NOT INITIAL AND lv_fy_val IS NOT INITIAL AND lv_fy_cap < lv_fy_val THEN '2'
                                    WHEN lv_fy_cap IS NOT INITIAL AND lv_fy_val IS NOT INITIAL THEN '1' ).
    DATA(lv_yoa) = get( |FixedAssetYearOfAcqnCode| ).

    IF mv_process = 'RETIRE'.
      DATA(lv_btt) = to_upper( get( |BusinessTransactionType| ) ).
      IF lv_btt IS INITIAL.
        lv_btt = 'RA20'.
        derive( iv_key = 'BusinessTransactionType' iv_value = 'RA20' ).
      ENDIF.
      IF lv_btt <> 'RA20' AND lv_btt <> 'RA21' AND lv_btt <> 'RA22' AND lv_btt <> 'RA23'.
        add( iv_sev = 'E' iv_field = 'BusinessTransactionType' iv_text = |Transaction type { lv_btt } is not a retirement (RA20 / RA21)| ).
      ELSEIF lv_btt = 'RA21'.
        add( iv_sev = 'W' iv_field = 'BusinessTransactionType'
             iv_text = 'RA21 nets cost and depreciation into one P&L line - CFA uses RA20 so DTF reporting gets the split' ).
      ENDIF.
      DATA(lv_rtype) = get( |FixedAssetRetirementType| ).
      DATA(lv_part) = 0.
      IF has( |AstRtrmtAmtInTransCrcy| ).
        lv_part += 1.
      ENDIF.
      IF has( |FxdAstRetirementRatioInPercent| ).
        lv_part += 1.
        IF num( get( |FxdAstRetirementRatioInPercent| ) ) <= 0 OR num( get( |FxdAstRetirementRatioInPercent| ) ) > 100.
          add( iv_sev = 'E' iv_field = 'FxdAstRetirementRatioInPercent' iv_text = 'Percentage must be above 0 and at most 100' ).
        ENDIF.
      ENDIF.
      IF has( |FxdAstRtrmtQuantityInBaseUnit| ).
        lv_part += 1.
      ENDIF.
      IF lv_part > 1.
        add( iv_sev = 'E' iv_field = 'FixedAssetRetirementType' iv_text = 'Give only one of: amount, percentage or quantity' ).
      ENDIF.
      IF lv_rtype IS INITIAL.
        derive( iv_key = 'FixedAssetRetirementType' iv_value = COND #( WHEN lv_part = 0 THEN '1'
                                                                       WHEN has( |FxdAstRetirementRatioInPercent| ) THEN '3'
                                                                       WHEN has( |FxdAstRtrmtQuantityInBaseUnit| ) THEN '4'
                                                                       ELSE '2' ) ).
        IF lv_part = 0.
          add( iv_sev = 'I' iv_field = 'FixedAssetRetirementType' iv_text = 'Complete retirement (type 1)' ).
        ENDIF.
      ELSEIF lv_rtype = '1' AND lv_part > 0.
        add( iv_sev = 'E' iv_field = 'FixedAssetRetirementType' iv_text = 'Type 1 is a complete retirement - remove the partial amount, percentage or quantity' ).
      ENDIF.
      IF has( |AstRtrmtAmtInTransCrcy| ) AND get( |FxdAstRetirementTransCrcy| ) IS INITIAL.
        derive( iv_key = 'FxdAstRetirementTransCrcy' iv_value = ls_cc-currency ).
      ENDIF.
      DATA(lv_rev) = get( |AstRevenueAmountInTransCrcy| ).
      IF lv_rev IS NOT INITIAL.
        IF num( lv_rev ) < 0.
          add( iv_sev = 'E' iv_field = 'AstRevenueAmountInTransCrcy' iv_text = 'Revenue must be positive' ).
        ENDIF.
        IF get( |FxdAstRtrmtRevnTransCrcy| ) IS INITIAL.
          derive( iv_key = 'FxdAstRtrmtRevnTransCrcy' iv_value = ls_cc-currency ).
        ENDIF.
        IF get( |FxdAstRtrmtRevnCurrencyRole| ) IS INITIAL.
          derive( iv_key = 'FxdAstRtrmtRevnCurrencyRole' iv_value = '10' ).
        ENDIF.
        IF get( |FxdAstRetirementRevenueType| ) IS INITIAL.
          derive( iv_key = 'FxdAstRetirementRevenueType' iv_value = '1' ).
        ENDIF.
      ELSEIF lv_btt = 'RA20'.
        add( iv_sev = 'E' iv_field = 'AstRevenueAmountInTransCrcy'
             iv_text = 'RA20 needs a revenue amount - CFA keys the original acquisition cost so DTF gets the cost and depreciation split' ).
      ENDIF.
      IF lv_btt = 'RA21' AND lv_rev IS NOT INITIAL.
        add( iv_sev = 'E' iv_field = 'AstRevenueAmountInTransCrcy' iv_text = 'RA21 is a retirement without revenue - remove the revenue amount or use RA20' ).
      ENDIF.
      IF lv_part > 0 AND lv_yoa IS INITIAL AND lv_yoa_exp IS NOT INITIAL.
        derive( iv_key = 'FixedAssetYearOfAcqnCode' iv_value = lv_yoa_exp ).
      ENDIF.
    ENDIF.

    IF mv_process = 'REVAL'.
      IF get( |BusinessTransactionType| ) IS INITIAL.
        derive( iv_key = 'BusinessTransactionType' iv_value = 'RA60' ).
      ENDIF.
      DATA(lv_dc) = to_upper( get( |DebitCreditCode| ) ).
      IF lv_dc <> 'S' AND lv_dc <> 'H'.
        add( iv_sev = 'E' iv_field = 'DebitCreditCode' iv_text = 'Debit/credit must be S (cost up) or H (cost down)' ).
      ENDIF.
      DATA(lt_amt) = VALUE string_table( ( |FxdAstRevalAcqnAmtInFC| ) ( |FxdAstRevalCYrDeprAmtInFC| ) ( |FxdAstRevalPrYrDeprAmtInFC| ) ).
      DATA(lv_amts) = 0.
      LOOP AT lt_amt INTO DATA(lv_af).
        DATA(lv_av) = get( lv_af ).
        IF lv_av IS NOT INITIAL.
          lv_amts += 1.
          IF is_number( lv_av ) = abap_true AND num( lv_av ) < 0.
            add( iv_sev = 'E' iv_field = lv_af
                 iv_text = |{ lv_af } is negative - amounts are always positive, S/H sets the direction| ).
          ENDIF.
        ENDIF.
      ENDLOOP.
      IF lv_amts = 0.
        add( iv_sev = 'E' iv_field = 'FxdAstRevalAcqnAmtInFC' iv_text = 'No revaluation amount on this line' ).
      ENDIF.
      IF get( |FxdAstRevalFuncnlCrcy| ) IS INITIAL.
        derive( iv_key = 'FxdAstRevalFuncnlCrcy' iv_value = ls_cc-currency ).
      ENDIF.
      IF lv_yoa IS INITIAL AND lv_yoa_exp IS NOT INITIAL.
        derive( iv_key = 'FixedAssetYearOfAcqnCode' iv_value = lv_yoa_exp ).
        add( iv_sev = 'I' iv_field = 'FixedAssetYearOfAcqnCode'
             iv_text = COND #( WHEN lv_yoa_exp = '2' THEN |Year of acquisition set to 2 (prior years) - capitalised FY{ lv_fy_cap }|
                               ELSE |Year of acquisition set to 1 (current year) - capitalised FY{ lv_fy_cap }| ) ).
        lv_yoa = lv_yoa_exp.
      ELSEIF lv_yoa IS NOT INITIAL AND lv_yoa_exp IS NOT INITIAL AND lv_yoa <> lv_yoa_exp.
        add( iv_sev = 'E' iv_field = 'FixedAssetYearOfAcqnCode'
             iv_text = |Year of acquisition { lv_yoa } does not fit - asset capitalised FY{ lv_fy_cap }, value date FY{ lv_fy_val }: use { lv_yoa_exp } (else SAP AA/629)| ).
      ENDIF.
      IF lv_yoa = '1' AND has( |FxdAstRevalPrYrDeprAmtInFC| ).
        add( iv_sev = 'E' iv_field = 'FxdAstRevalPrYrDeprAmtInFC' iv_text = 'Prior-year depreciation needs year of acquisition 2' ).
      ENDIF.
      IF ls_dl-LastRevaluationDate IS NOT INITIAL AND ls_dl-LastRevaluationDate >= lv_valdate.
        add( iv_sev = 'W' iv_field = 'AssetValueDate' iv_text = |Asset was already revalued on { fmt_date( ls_dl-LastRevaluationDate ) }| ).
      ENDIF.
    ENDIF.
  ENDMETHOD.


  METHOD check_values.
    DATA lv_kostl TYPE c LENGTH 10.
    DATA lv_prctr TYPE c LENGTH 10.
    DATA lv_lifnr TYPE c LENGTH 10.
    LOOP AT mt_kv INTO DATA(ls) WHERE v IS NOT INITIAL.
      DATA(lv) = to_upper( condense( ls-v ) ).
      CASE ls-k.
        WHEN 'CostCenter'.
          lv_kostl = lv.
          lv_kostl = |{ lv_kostl ALPHA = IN }|.
          SELECT SINGLE CostCenter FROM i_costcenter
            WHERE ControllingArea = @is_cc-co_area AND CostCenter = @lv_kostl
              AND ValidityStartDate <= @iv_date AND ValidityEndDate >= @iv_date
            INTO @DATA(lv_x1).
          IF sy-subrc <> 0.
            add( iv_sev = 'E' iv_field = ls-k iv_text = |Cost center { ls-v } is not valid on { fmt_date( iv_date ) }| ).
          ENDIF.
        WHEN 'ProfitCenter'.
          lv_prctr = lv.
          lv_prctr = |{ lv_prctr ALPHA = IN }|.
          SELECT SINGLE ProfitCenter FROM i_profitcenter
            WHERE ControllingArea = @is_cc-co_area AND ProfitCenter = @lv_prctr
              AND ValidityStartDate <= @iv_date AND ValidityEndDate >= @iv_date
            INTO @DATA(lv_x2).
          IF sy-subrc <> 0.
            add( iv_sev = 'E' iv_field = ls-k iv_text = |Profit center { ls-v } is not valid on { fmt_date( iv_date ) }| ).
          ENDIF.
        WHEN 'Plant'.
          SELECT SINGLE Plant FROM i_plant WHERE Plant = @lv INTO @DATA(lv_x3).
          IF sy-subrc <> 0.
            add( iv_sev = 'E' iv_field = ls-k iv_text = |Plant { ls-v } does not exist| ).
          ENDIF.
        WHEN 'AssetLocation'.
          SELECT SINGLE Location FROM i_location WHERE Location = @lv INTO @DATA(lv_x4).
          IF sy-subrc <> 0.
            add( iv_sev = 'E' iv_field = ls-k iv_text = |Location { ls-v } does not exist| ).
          ENDIF.
        WHEN 'FunctionalArea'.
          SELECT SINGLE FunctionalArea FROM i_functionalarea WHERE FunctionalArea = @lv INTO @DATA(lv_x5).
          IF sy-subrc <> 0.
            add( iv_sev = 'E' iv_field = ls-k iv_text = |Functional area { ls-v } does not exist| ).
          ENDIF.
        WHEN 'Segment'.
          SELECT SINGLE Segment FROM i_segment WHERE Segment = @lv INTO @DATA(lv_x6).
          IF sy-subrc <> 0.
            add( iv_sev = 'E' iv_field = ls-k iv_text = |Segment { ls-v } does not exist| ).
          ENDIF.
        WHEN 'WBSElementExternalID'.
          SELECT SINGLE ProjectElement FROM i_enterpriseprojectelement WHERE ProjectElement = @lv INTO @DATA(lv_x7).
          IF sy-subrc <> 0.
            add( iv_sev = 'E' iv_field = ls-k iv_text = |WBS element { ls-v } does not exist| ).
          ENDIF.
        WHEN 'Supplier'.
          lv_lifnr = lv.
          lv_lifnr = |{ lv_lifnr ALPHA = IN }|.
          SELECT SINGLE Supplier FROM i_supplier WHERE Supplier = @lv_lifnr INTO @DATA(lv_x11).
          IF sy-subrc <> 0.
            add( iv_sev = 'E' iv_field = ls-k iv_text = |Supplier { ls-v } does not exist| ).
          ENDIF.
        WHEN 'AssetCountryOfOrigin'.
          SELECT SINGLE Country FROM i_country WHERE Country = @lv INTO @DATA(lv_x12).
          IF sy-subrc <> 0.
            add( iv_sev = 'E' iv_field = ls-k iv_text = |Country { ls-v } does not exist| ).
          ENDIF.
        WHEN 'OriginalAcquisitionCurrency'.
          SELECT SINGLE Currency FROM i_currency WHERE Currency = @lv INTO @DATA(lv_x13).
          IF sy-subrc <> 0.
            add( iv_sev = 'E' iv_field = ls-k iv_text = |Currency { ls-v } does not exist| ).
          ENDIF.
      ENDCASE.
    ENDLOOP.
  ENDMETHOD.


  METHOD fiscal_year.
    SELECT SINGLE FiscalYear FROM i_fiscalcalendardate
      WHERE FiscalYearVariant = @iv_fyv AND CalendarDate = @iv_date
      INTO @DATA(lv_fy).
    IF sy-subrc = 0.
      rv = lv_fy.
    ENDIF.
  ENDMETHOD.


  METHOD company.
    READ TABLE mt_cc INTO rs WITH TABLE KEY company_code = iv_cc.
    IF sy-subrc = 0.
      RETURN.
    ENDIF.
    rs-company_code = iv_cc.
    SELECT SINGLE ControllingArea, Currency, FiscalYearVariant FROM i_companycode
      WHERE CompanyCode = @iv_cc INTO @DATA(ls).
    IF sy-subrc = 0.
      rs-found = abap_true.
      rs-co_area = ls-ControllingArea.
      rs-currency = ls-Currency.
      rs-fyv = ls-FiscalYearVariant.
    ENDIF.
    INSERT rs INTO TABLE mt_cc.
  ENDMETHOD.


  METHOD add.
    APPEND VALUE #( severity = iv_sev field = iv_field text = iv_text msgid = 'ZAMP' ) TO mt_msgs.
  ENDMETHOD.


  METHOD get.
    READ TABLE mt_kv INTO DATA(ls) WITH KEY k = iv_key.
    IF sy-subrc = 0.
      rv = condense( ls-v ).
    ENDIF.
  ENDMETHOD.


  METHOD has.
    rv = xsdbool( get( iv_key ) IS NOT INITIAL ).
  ENDMETHOD.


  METHOD derive.
    APPEND VALUE #( k = iv_key v = iv_value ) TO mt_derived.
    READ TABLE mt_kv ASSIGNING FIELD-SYMBOL(<kv>) WITH KEY k = iv_key.
    IF sy-subrc = 0.
      <kv>-v = iv_value.
    ELSE.
      APPEND VALUE #( k = iv_key v = iv_value ) TO mt_kv.
    ENDIF.
  ENDMETHOD.


  METHOD is_date.
    DATA(lv) = condense( iv ).
    IF strlen( lv ) <> 10.
      RETURN.
    ENDIF.
    IF lv+4(1) <> '-' OR lv+7(1) <> '-'.
      RETURN.
    ENDIF.
    DATA(lv_y) = substring( val = lv len = 4 ).
    DATA(lv_m) = substring( val = lv off = 5 len = 2 ).
    DATA(lv_dd) = substring( val = lv off = 8 len = 2 ).
    IF lv_y CN '0123456789' OR lv_m CN '0123456789' OR lv_dd CN '0123456789'.
      RETURN.
    ENDIF.
    DATA(lv_mi) = CONV i( lv_m ).
    DATA(lv_di) = CONV i( lv_dd ).
    IF lv_mi < 1 OR lv_mi > 12 OR lv_di < 1.
      RETURN.
    ENDIF.
    DATA lv_next TYPE d.
    IF lv_mi = 12.
      lv_next = |{ CONV i( lv_y ) + 1 WIDTH = 4 ALIGN = RIGHT PAD = '0' }0101|.
    ELSE.
      lv_next = |{ lv_y }{ lv_mi + 1 WIDTH = 2 ALIGN = RIGHT PAD = '0' }01|.
    ENDIF.
    DATA lv_last TYPE d.
    lv_last = lv_next - 1.
    IF lv_di > CONV i( lv_last+6(2) ).
      RETURN.
    ENDIF.
    rv = abap_true.
  ENDMETHOD.


  METHOD to_date.
    IF is_date( iv ) = abap_true.
      DATA(lv) = condense( iv ).
      rv = |{ substring( val = lv len = 4 ) }{ substring( val = lv off = 5 len = 2 ) }{ substring( val = lv off = 8 len = 2 ) }|.
    ENDIF.
  ENDMETHOD.


  METHOD is_number.
    DATA(lv) = condense( iv ).
    IF lv IS INITIAL.
      rv = abap_true.
      RETURN.
    ENDIF.
    TRY.
        DATA(lv_n) = CONV decfloat34( lv ).
        rv = abap_true.
      CATCH cx_root.
        rv = abap_false.
    ENDTRY.
  ENDMETHOD.


  METHOD num.
    TRY.
        rv = CONV decfloat34( condense( iv ) ).
      CATCH cx_root.
        rv = 0.
    ENDTRY.
  ENDMETHOD.


  METHOD fmt.
    DATA(lv_t) = cl_abap_typedescr=>describe_by_data( iv )->type_kind.
    CASE lv_t.
      WHEN 'D'.
        IF iv IS NOT INITIAL.
          rv = fmt_date( CONV d( iv ) ).
        ENDIF.
      WHEN 'N'.
        rv = |{ iv ALPHA = OUT }|.
      WHEN 'P' OR 'I' OR 'b' OR 's' OR 'F' OR 'a' OR 'e'.
        rv = |{ CONV decfloat34( iv ) }|.
      WHEN OTHERS.
        rv = |{ iv ALPHA = OUT }|.
    ENDCASE.
    rv = condense( rv ).
  ENDMETHOD.


  METHOD fmt_date.
    IF iv IS INITIAL.
      RETURN.
    ENDIF.
    rv = |{ iv(4) }-{ iv+4(2) }-{ iv+6(2) }|.
  ENDMETHOD.

ENDCLASS.