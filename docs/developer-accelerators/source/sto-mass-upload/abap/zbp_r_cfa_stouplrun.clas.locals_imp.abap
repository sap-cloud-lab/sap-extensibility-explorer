CLASS lhc_run DEFINITION INHERITING FROM cl_abap_behavior_handler.
  PRIVATE SECTION.
    METHODS get_global_authorizations FOR GLOBAL AUTHORIZATION
      IMPORTING REQUEST requested_authorizations FOR Run RESULT result.
    METHODS get_instance_features FOR INSTANCE FEATURES
      IMPORTING keys REQUEST requested_features FOR Run RESULT result.
    METHODS checkRun FOR MODIFY
      IMPORTING keys FOR ACTION Run~checkRun RESULT result.
    METHODS postRun FOR MODIFY
      IMPORTING keys FOR ACTION Run~postRun RESULT result.
    METHODS processRun FOR MODIFY
      IMPORTING keys FOR ACTION Run~processRun RESULT result.
    METHODS parseFile FOR DETERMINE ON MODIFY
      IMPORTING keys FOR Run~parseFile.
    METHODS setRunId FOR DETERMINE ON SAVE
      IMPORTING keys FOR Run~setRunId.
ENDCLASS.


CLASS lhc_run IMPLEMENTATION.

  METHOD get_global_authorizations.
    result = VALUE #( %create          = if_abap_behv=>auth-allowed
                      %update          = if_abap_behv=>auth-allowed
                      %delete          = if_abap_behv=>auth-allowed
                      %action-checkRun = if_abap_behv=>auth-allowed
                      %action-postRun  = if_abap_behv=>auth-allowed
                      %action-processRun = if_abap_behv=>auth-allowed
                      %action-Edit     = if_abap_behv=>auth-allowed ).
  ENDMETHOD.


  METHOD get_instance_features.
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run FIELDS ( Status TotalLines OkLines WarningLines PostedLines )
      WITH CORRESPONDING #( keys )
      RESULT DATA(lt_runs).

    result = VALUE #( FOR r IN lt_runs
      ( %tky             = r-%tky
        %update          = COND #( WHEN r-Status = 'Q' THEN if_abap_behv=>fc-o-disabled ELSE if_abap_behv=>fc-o-enabled )
        %delete          = COND #( WHEN r-Status = 'Q' OR r-PostedLines > 0 THEN if_abap_behv=>fc-o-disabled ELSE if_abap_behv=>fc-o-enabled )
        %action-Edit     = COND #( WHEN r-Status = 'Q' OR r-Status = 'P' THEN if_abap_behv=>fc-o-disabled ELSE if_abap_behv=>fc-o-enabled )
        %action-checkRun = COND #( WHEN r-%is_draft = if_abap_behv=>mk-on OR r-Status = 'P' OR r-TotalLines = 0
                                   THEN if_abap_behv=>fc-o-disabled ELSE if_abap_behv=>fc-o-enabled )
        %action-postRun  = COND #( WHEN r-%is_draft = if_abap_behv=>mk-on OR r-Status = 'Q' OR r-Status = 'P'
                                     OR r-OkLines + r-WarningLines = 0
                                   THEN if_abap_behv=>fc-o-disabled ELSE if_abap_behv=>fc-o-enabled )
        %action-processRun = COND #( WHEN r-%is_draft = if_abap_behv=>mk-on OR r-Status = 'Q' OR r-Status = 'P' OR r-TotalLines = 0
                                     THEN if_abap_behv=>fc-o-disabled ELSE if_abap_behv=>fc-o-enabled ) ) ).
  ENDMETHOD.


  METHOD checkRun.
    MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run UPDATE FIELDS ( JobMode Status StatusText )
      WITH VALUE #( FOR k IN keys ( %tky       = k-%tky
                                    JobMode    = 'C'
                                    Status     = 'Q'
                                    StatusText = 'Checking in the background.' ) ).
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run ALL FIELDS WITH CORRESPONDING #( keys ) RESULT DATA(lt_runs).
    result = VALUE #( FOR r IN lt_runs ( %tky = r-%tky %param = r ) ).
  ENDMETHOD.


  METHOD postRun.
    MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run UPDATE FIELDS ( JobMode Status StatusText )
      WITH VALUE #( FOR k IN keys ( %tky       = k-%tky
                                    JobMode    = 'P'
                                    Status     = 'Q'
                                    StatusText = 'Posting in the background.' ) ).
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run ALL FIELDS WITH CORRESPONDING #( keys ) RESULT DATA(lt_runs).
    result = VALUE #( FOR r IN lt_runs ( %tky = r-%tky %param = r ) ).
  ENDMETHOD.


  METHOD processRun.
    " Upload flow: simulate only - SAP checks every STO, nothing is posted; the user selects STOs and posts them
    MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run UPDATE FIELDS ( JobMode Status StatusText )
      WITH VALUE #( FOR k IN keys ( %tky       = k-%tky
                                    JobMode    = 'C'
                                    Status     = 'Q'
                                    StatusText = 'Simulating in the background.' ) ).
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run ALL FIELDS WITH CORRESPONDING #( keys ) RESULT DATA(lt_runs).
    result = VALUE #( FOR r IN lt_runs ( %tky = r-%tky %param = r ) ).
  ENDMETHOD.


  METHOD parseFile.
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run FIELDS ( Attachment FileName )
      WITH CORRESPONDING #( keys )
      RESULT DATA(lt_runs).

    LOOP AT lt_runs INTO DATA(ls_run).
      " replace any lines from an earlier file
      READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
        ENTITY Run BY \_Item FIELDS ( ItemUuid )
        WITH VALUE #( ( %tky = ls_run-%tky ) )
        RESULT DATA(lt_old).
      IF lt_old IS NOT INITIAL.
        MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
          ENTITY Item DELETE FROM VALUE #( FOR o IN lt_old ( %tky = o-%tky ) ).
      ENDIF.

      IF ls_run-Attachment IS INITIAL.
        MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
          ENTITY Run UPDATE FIELDS ( TotalLines OkLines WarningLines ErrorLines PostedLines StoCount Status StatusText )
          WITH VALUE #( ( %tky = ls_run-%tky Status = 'N' StatusText = 'Upload the STO template (.xlsx).' ) ).
        CONTINUE.
      ENDIF.

      zcl_cfa_stoupl_xlsx=>parse( EXPORTING iv_content = ls_run-Attachment
                                  IMPORTING et_lines   = DATA(lt_lines)
                                            ev_error   = DATA(lv_error) ).
      IF lv_error IS NOT INITIAL.
        APPEND VALUE #( %tky               = ls_run-%tky
                        %element-Attachment = if_abap_behv=>mk-on
                        %msg               = new_message_with_text( severity = if_abap_behv_message=>severity-error
                                                                    text     = lv_error ) ) TO reported-run.
        MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
          ENTITY Run UPDATE FIELDS ( TotalLines Status StatusText )
          WITH VALUE #( ( %tky = ls_run-%tky TotalLines = 0 Status = 'N' StatusText = lv_error ) ).
        CONTINUE.
      ENDIF.

      MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
        ENTITY Run CREATE BY \_Item
        FIELDS ( RowNo SequenceNo OrderType Product Plant PurchasingGroup POQuantity GIQuantity
                 CostCenter WBSElement ItemText GLAccount
                 DeliveryName1 DeliveryName2 DeliveryStreet DeliveryHouseNumber DeliveryCity
                 DeliveryPostalCode DeliveryRegion DeliveryCountry Status )
        WITH VALUE #( ( %tky    = ls_run-%tky
                        %target = VALUE #( FOR l IN lt_lines INDEX INTO i
                                           ( %cid            = |L{ i }|
                                             %is_draft       = ls_run-%is_draft
                                             RowNo           = l-row_no
                                             SequenceNo      = l-seq_no
                                             OrderType       = l-order_type
                                             Product         = l-product
                                             Plant           = l-plant
                                             PurchasingGroup = l-purch_group
                                             POQuantity      = l-po_qty
                                             GIQuantity      = l-gi_qty
                                             CostCenter      = l-cost_center
                                             WBSElement      = l-wbs_element
                                             ItemText        = l-item_text
                                             GLAccount       = l-gl_account
                                             DeliveryName1   = l-dlv_name1
                                             DeliveryName2   = l-dlv_name2
                                             DeliveryStreet  = l-dlv_street
                                             DeliveryHouseNumber = l-dlv_house_no
                                             DeliveryCity    = l-dlv_city
                                             DeliveryPostalCode = l-dlv_postcode
                                             DeliveryRegion  = l-dlv_region
                                             DeliveryCountry = l-dlv_country
                                             Status          = ' ' ) ) ) ).

      MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
        ENTITY Run UPDATE FIELDS ( TotalLines OkLines WarningLines ErrorLines PostedLines StoCount Status StatusText )
        WITH VALUE #( ( %tky       = ls_run-%tky
                        TotalLines = lines( lt_lines )
                        Status     = 'N'
                        StatusText = |{ lines( lt_lines ) } lines read from { ls_run-FileName }. Save, then choose Check.| ) ).
    ENDLOOP.
  ENDMETHOD.


  METHOD setRunId.
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run FIELDS ( RunId Status )
      WITH CORRESPONDING #( keys )
      RESULT DATA(lt_runs).
    DELETE lt_runs WHERE RunId IS NOT INITIAL.
    IF lt_runs IS INITIAL.
      RETURN.
    ENDIF.
    " highest run number across all runs
    SELECT MAX( run_id ) FROM zcfa_stoupl_run INTO @DATA(lv_max). "#EC CI_NOWHERE
    DATA lv_next TYPE n LENGTH 10.
    lv_next = lv_max.
    LOOP AT lt_runs INTO DATA(ls_run).
      lv_next = lv_next + 1.
      MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
        ENTITY Run UPDATE FIELDS ( RunId Status )
        WITH VALUE #( ( %tky   = ls_run-%tky
                        RunId  = lv_next
                        Status = COND #( WHEN ls_run-Status IS INITIAL THEN 'N' ELSE ls_run-Status ) ) ).
    ENDLOOP.
  ENDMETHOD.

ENDCLASS.


CLASS lhc_item DEFINITION INHERITING FROM cl_abap_behavior_handler.
  PRIVATE SECTION.
    METHODS get_instance_features FOR INSTANCE FEATURES
      IMPORTING keys REQUEST requested_features FOR Item RESULT result.
    METHODS resetStatus FOR DETERMINE ON MODIFY
      IMPORTING keys FOR Item~resetStatus.
    METHODS setRowNo FOR DETERMINE ON MODIFY
      IMPORTING keys FOR Item~setRowNo.
    METHODS postSequence FOR MODIFY
      IMPORTING keys FOR ACTION Item~postSequence RESULT result.
ENDCLASS.


CLASS lhc_item IMPLEMENTATION.

  METHOD setRowNo.
    " a line added on the screen gets the next free row number of its upload
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Item FIELDS ( RunUuid RowNo ) WITH CORRESPONDING #( keys ) RESULT DATA(lt_new).
    DELETE lt_new WHERE RowNo IS NOT INITIAL.
    CHECK lt_new IS NOT INITIAL.
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run BY \_Item FIELDS ( RunUuid RowNo )
      WITH VALUE #( FOR ls_r IN lt_new ( %is_draft = ls_r-%is_draft RunUuid = ls_r-RunUuid ) )
      RESULT DATA(lt_all).
    DATA lt_upd TYPE TABLE FOR UPDATE zr_cfa_stouplrun\\Item.
    LOOP AT lt_new INTO DATA(ls_n).
      DATA(lv_max) = 0.
      LOOP AT lt_all INTO DATA(ls_a) WHERE RunUuid = ls_n-RunUuid.
        IF ls_a-RowNo > lv_max.
          lv_max = ls_a-RowNo.
        ENDIF.
      ENDLOOP.
      lv_max = lv_max + 1.
      APPEND VALUE #( %tky = ls_n-%tky RowNo = lv_max %control-RowNo = if_abap_behv=>mk-on ) TO lt_upd.
      READ TABLE lt_all ASSIGNING FIELD-SYMBOL(<ls_a>) WITH KEY ItemUuid = ls_n-ItemUuid.
      IF sy-subrc = 0.
        <ls_a>-RowNo = lv_max.
      ENDIF.
    ENDLOOP.
    MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Item UPDATE FROM lt_upd.
  ENDMETHOD.

  METHOD get_instance_features.
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Item FIELDS ( Status )
      WITH CORRESPONDING #( keys )
      RESULT DATA(lt_items).
    result = VALUE #( FOR i IN lt_items
      ( %tky    = i-%tky
        %update = COND #( WHEN i-Status = 'P' THEN if_abap_behv=>fc-o-disabled ELSE if_abap_behv=>fc-o-enabled )
        %delete = COND #( WHEN i-Status = 'P' THEN if_abap_behv=>fc-o-disabled ELSE if_abap_behv=>fc-o-enabled )
        %action-postSequence = COND #( WHEN i-%is_draft = if_abap_behv=>mk-on OR i-Status = 'P'
                                       THEN if_abap_behv=>fc-o-disabled ELSE if_abap_behv=>fc-o-enabled ) ) ).
  ENDMETHOD.


  METHOD resetStatus.
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Item FIELDS ( Status )
      WITH CORRESPONDING #( keys )
      RESULT DATA(lt_items).
    DELETE lt_items WHERE Status = 'P' OR Status = ' '.
    IF lt_items IS INITIAL.
      RETURN.
    ENDIF.
    MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Item UPDATE FIELDS ( Status StatusCriticality StatusName Message )
      WITH VALUE #( FOR i IN lt_items ( %tky              = i-%tky
                                        Status            = ' '
                                        StatusCriticality = 0
                                        StatusName        = 'Changed - recheck'
                                        Message           = '' ) ).
  ENDMETHOD.

  METHOD postSequence.
    " Post the whole STO (all lines with the same sequence) for every selected line
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Item FIELDS ( RunUuid SequenceNo Status )
      WITH CORRESPONDING #( keys )
      RESULT DATA(lt_sel).

    DATA lt_runs TYPE TABLE FOR READ IMPORT zr_cfa_stouplrun\\Run.
    LOOP AT lt_sel INTO DATA(ls_sel).
      IF NOT line_exists( lt_runs[ RunUuid = ls_sel-RunUuid ] ).
        APPEND VALUE #( RunUuid = ls_sel-RunUuid %is_draft = if_abap_behv=>mk-off ) TO lt_runs.
      ENDIF.
    ENDLOOP.

    " never start a second posting while this upload is still being processed
    " (a run still 'processing' after 15 minutes has stopped and may be posted again)
    DATA lv_now TYPE timestampl.
    GET TIME STAMP FIELD lv_now.
    DATA(lv_stale) = cl_abap_tstmp=>subtractsecs( tstmp = lv_now secs = 900 ).
    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run FIELDS ( Status LastChangedAt ) WITH CORRESPONDING #( lt_runs )
      RESULT DATA(lt_runstat).
    LOOP AT lt_runstat INTO DATA(ls_rs) WHERE Status = 'Q' AND LastChangedAt > lv_stale.
      DELETE lt_runs WHERE RunUuid = ls_rs-RunUuid.
      LOOP AT keys INTO DATA(ls_key).
        IF line_exists( lt_sel[ %tky = ls_key-%tky RunUuid = ls_rs-RunUuid ] ).
          APPEND VALUE #( %tky = ls_key-%tky ) TO failed-item.
          APPEND VALUE #( %tky = ls_key-%tky
                          %msg = new_message_with_text( severity = if_abap_behv_message=>severity-error
                                                        text     = 'This upload is still being processed. Try again in a moment.' ) ) TO reported-item.
        ENDIF.
      ENDLOOP.
    ENDLOOP.
    IF lt_runs IS INITIAL.
      RETURN.
    ENDIF.

    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Run BY \_Item FIELDS ( RunUuid SequenceNo Status LastChangedAt )
      WITH CORRESPONDING #( lt_runs )
      RESULT DATA(lt_all).

    DATA lt_upd TYPE TABLE FOR UPDATE zr_cfa_stouplrun\\Item.
    LOOP AT lt_all INTO DATA(ls_all) WHERE Status <> 'P' AND ( Status <> 'Q' OR LastChangedAt < lv_stale ).
      IF line_exists( lt_sel[ RunUuid = ls_all-RunUuid SequenceNo = ls_all-SequenceNo ] ).
        APPEND VALUE #( %tky = ls_all-%tky Status = 'R' ) TO lt_upd.
        APPEND ls_all-ItemUuid TO zcl_cfa_stoupl_engine=>gt_post_items.
      ENDIF.
    ENDLOOP.

    IF lt_upd IS NOT INITIAL.
      MODIFY ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
        ENTITY Item UPDATE FIELDS ( Status ) WITH lt_upd
        ENTITY Run UPDATE FIELDS ( JobMode Status StatusText )
        WITH VALUE #( FOR r IN lt_runs ( RunUuid    = r-RunUuid
                                         %is_draft  = if_abap_behv=>mk-off
                                         JobMode    = 'S'
                                         Status     = 'Q'
                                         StatusText = 'Posting the selected STOs in the background.' ) ).
    ENDIF.

    READ ENTITIES OF zr_cfa_stouplrun IN LOCAL MODE
      ENTITY Item ALL FIELDS WITH CORRESPONDING #( keys ) RESULT DATA(lt_items).
    result = VALUE #( FOR it IN lt_items ( %tky = it-%tky %param = it ) ).
  ENDMETHOD.

ENDCLASS.


CLASS lsc_zr_cfa_stouplrun DEFINITION INHERITING FROM cl_abap_behavior_saver.
  PROTECTED SECTION.
    METHODS save_modified REDEFINITION.
ENDCLASS.


CLASS lsc_zr_cfa_stouplrun IMPLEMENTATION.

  METHOD save_modified.
    " lines the user selected for posting (collected by action postSequence in this request)
    DATA(lt_sel) = zcl_cfa_stoupl_engine=>gt_post_items.
    CLEAR zcl_cfa_stoupl_engine=>gt_post_items.
    LOOP AT update-run INTO DATA(ls_run)
         WHERE %control-JobMode = if_abap_behv=>mk-on AND ( JobMode = 'C' OR JobMode = 'P' OR JobMode = 'A' OR JobMode = 'S' ).
      zcl_cfa_stoupl_engine=>start( iv_run_uuid = ls_run-RunUuid iv_mode = ls_run-JobMode it_items = lt_sel ).
    ENDLOOP.
  ENDMETHOD.

ENDCLASS.
