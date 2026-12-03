CLASS lhc_run DEFINITION INHERITING FROM cl_abap_behavior_handler.
  PRIVATE SECTION.
    METHODS get_global_authorizations FOR GLOBAL AUTHORIZATION
      IMPORTING REQUEST requested_authorizations FOR Run RESULT result.
    METHODS simulate FOR MODIFY
      IMPORTING keys FOR ACTION Run~simulate RESULT result.
    METHODS recount FOR MODIFY
      IMPORTING keys FOR ACTION Run~recount RESULT result.
    METHODS setrunid FOR DETERMINE ON SAVE
      IMPORTING keys FOR Run~setRunId.
    METHODS do_recount IMPORTING it_keys TYPE STANDARD TABLE.
ENDCLASS.

CLASS lhc_run IMPLEMENTATION.

  METHOD get_global_authorizations.
    result = VALUE #( %create = if_abap_behv=>auth-allowed
                      %update = if_abap_behv=>auth-allowed
                      %delete = if_abap_behv=>auth-allowed
                      %action-simulate = if_abap_behv=>auth-allowed
                      %action-recount = if_abap_behv=>auth-allowed ).
  ENDMETHOD.

  METHOD setrunid.
    READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Run FIELDS ( RunId Process ) WITH CORRESPONDING #( keys ) RESULT DATA(runs).
    DATA(lv_ts) = utclong_current( ).
    DATA(lv_txt) = |{ lv_ts TIMESTAMP = ISO }|.
    " 2026-12-01T03:15:02,1234567 -> UPLD_20261201_031502
    DATA(lv_id) = |UPLD_{ substring( val = lv_txt len = 4 ) }{ substring( val = lv_txt off = 5 len = 2 ) }{ substring( val = lv_txt off = 8 len = 2 ) }_| &&
                  |{ substring( val = lv_txt off = 11 len = 2 ) }{ substring( val = lv_txt off = 14 len = 2 ) }{ substring( val = lv_txt off = 17 len = 2 ) }|.
    MODIFY ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Run UPDATE FIELDS ( RunId Status )
      WITH VALUE #( FOR r IN runs WHERE ( RunId IS INITIAL ) ( %tky = r-%tky RunId = lv_id Status = 'N' ) ).
  ENDMETHOD.

  METHOD simulate.
    READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Run FIELDS ( Process ) WITH CORRESPONDING #( keys ) RESULT DATA(runs).
    LOOP AT runs INTO DATA(run).
      READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
        ENTITY Run BY \_Item FIELDS ( LineNumber Payload Status )
        WITH VALUE #( ( %tky = run-%tky ) ) RESULT DATA(items).
      SORT items BY LineNumber.
      DATA(lt_lines) = VALUE zcl_cfa_amp_check=>tt_line(
        FOR i IN items WHERE ( Status <> 'P' ) ( item_uuid = i-ItemUuid line_no = i-LineNumber payload = i-Payload ) ).
      NEW zcl_cfa_amp_check( )->run( EXPORTING iv_process = run-Process CHANGING ct_lines = lt_lines ).

      " replace the messages of the checked lines
      READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
        ENTITY Item BY \_Message FIELDS ( MsgUuid )
        WITH VALUE #( FOR l IN lt_lines ( %key-ItemUuid = l-item_uuid ) ) RESULT DATA(oldmsgs).
      IF oldmsgs IS NOT INITIAL.
        MODIFY ENTITIES OF zr_cfa_amprun IN LOCAL MODE
          ENTITY Message DELETE FROM VALUE #( FOR o IN oldmsgs ( %key-MsgUuid = o-MsgUuid ) ).
      ENDIF.

      MODIFY ENTITIES OF zr_cfa_amprun IN LOCAL MODE
        ENTITY Item UPDATE FIELDS ( Status MessageSummary BeforeValues AssetText AssetClass CompanyCode MasterFixedAsset FixedAsset )
        WITH VALUE #( FOR l IN lt_lines ( %key-ItemUuid = l-item_uuid
                                          Status = l-status MessageSummary = l-summary BeforeValues = l-before
                                          AssetText = l-asset_text AssetClass = l-asset_class CompanyCode = l-company_code
                                          MasterFixedAsset = l-master_asset FixedAsset = l-sub_asset ) )
        ENTITY Item CREATE BY \_Message
          FIELDS ( RunUuid LineNumber Source Severity FieldName MessageId MessageNumber MessageText SortNo )
          WITH VALUE #( FOR l2 IN lt_lines ( %key-ItemUuid = l2-item_uuid
                          %target = VALUE #( FOR m IN l2-msgs INDEX INTO ix
                                             ( %cid = |M{ l2-line_no }_{ ix }| RunUuid = run-RunUuid LineNumber = l2-line_no
                                               Source = 'A' Severity = m-severity FieldName = m-field MessageId = m-msgid
                                               MessageNumber = m-msgno MessageText = m-text SortNo = ix ) ) ) )
        FAILED DATA(f) REPORTED DATA(r).

      MODIFY ENTITIES OF zr_cfa_amprun IN LOCAL MODE
        ENTITY Run UPDATE FIELDS ( SimulatedAt ) WITH VALUE #( ( %tky = run-%tky SimulatedAt = utclong_current( ) ) ).
    ENDLOOP.
    do_recount( keys ).
    READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Run ALL FIELDS WITH CORRESPONDING #( keys ) RESULT DATA(res).
    result = VALUE #( FOR x IN res ( %tky = x-%tky %param = x ) ).
  ENDMETHOD.

  METHOD recount.
    do_recount( keys ).
    READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Run ALL FIELDS WITH CORRESPONDING #( keys ) RESULT DATA(res).
    result = VALUE #( FOR x IN res ( %tky = x-%tky %param = x ) ).
  ENDMETHOD.

  METHOD do_recount.
    DATA lt_keys TYPE TABLE FOR READ IMPORT zr_cfa_amprun\\Run.
    lt_keys = CORRESPONDING #( it_keys ).
    READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Run FIELDS ( Status ) WITH lt_keys RESULT DATA(runs)
      ENTITY Run BY \_Item FIELDS ( Status ) WITH CORRESPONDING #( lt_keys ) RESULT DATA(items) LINK DATA(links).
    LOOP AT runs INTO DATA(run).
      DATA(n_tot) = 0. DATA(n_ok) = 0. DATA(n_w) = 0. DATA(n_e) = 0. DATA(n_p) = 0. DATA(n_f) = 0. DATA(n_new) = 0.
      LOOP AT links INTO DATA(lk) WHERE source-RunUuid = run-RunUuid.
        READ TABLE items INTO DATA(it) WITH KEY ItemUuid = lk-target-ItemUuid.
        n_tot += 1.
        CASE it-Status.
          WHEN 'R'. n_ok += 1.
          WHEN 'W'. n_w += 1.
          WHEN 'E'. n_e += 1.
          WHEN 'P'. n_p += 1.
          WHEN 'F'. n_f += 1.
          WHEN OTHERS. n_new += 1.
        ENDCASE.
      ENDLOOP.
      DATA(lv_st) = COND #( WHEN n_tot > 0 AND n_p = n_tot THEN 'P'
                            WHEN n_p > 0 THEN 'X'
                            WHEN n_new > 0 THEN 'N'
                            WHEN n_e > 0 OR n_f > 0 THEN 'E'
                            WHEN n_tot > 0 THEN 'S'
                            ELSE 'N' ).
      MODIFY ENTITIES OF zr_cfa_amprun IN LOCAL MODE
        ENTITY Run UPDATE FIELDS ( Status TotalLines OkLines WarningLines ErrorLines PostedLines FailedLines )
        WITH VALUE #( ( %tky = run-%tky Status = lv_st TotalLines = n_tot OkLines = n_ok WarningLines = n_w
                        ErrorLines = n_e PostedLines = n_p FailedLines = n_f ) ).
    ENDLOOP.
  ENDMETHOD.

ENDCLASS.

CLASS lhc_item DEFINITION INHERITING FROM cl_abap_behavior_handler.
  PRIVATE SECTION.
    METHODS recordresult FOR MODIFY
      IMPORTING keys FOR ACTION Item~recordResult RESULT result.
    METHODS resetstatus FOR DETERMINE ON MODIFY
      IMPORTING keys FOR Item~resetStatus.
ENDCLASS.

CLASS lhc_item IMPLEMENTATION.

  METHOD recordresult.
    READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Item FIELDS ( RunUuid LineNumber ) WITH CORRESPONDING #( keys ) RESULT DATA(items).
    READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Item BY \_Message FIELDS ( MsgUuid ) WITH CORRESPONDING #( keys ) RESULT DATA(oldmsgs).
    IF oldmsgs IS NOT INITIAL.
      MODIFY ENTITIES OF zr_cfa_amprun IN LOCAL MODE
        ENTITY Message DELETE FROM VALUE #( FOR o IN oldmsgs ( %key-MsgUuid = o-MsgUuid ) ).
    ENDIF.
    LOOP AT keys INTO DATA(k).
      READ TABLE items INTO DATA(it) WITH KEY ItemUuid = k-ItemUuid.
      SPLIT k-%param-Messages AT cl_abap_char_utilities=>newline INTO TABLE DATA(lt_rows).
      DATA lt_new TYPE TABLE FOR CREATE zr_cfa_amprun\\Item\_Message.
      CLEAR lt_new.
      DATA(lt_t) = VALUE zcl_cfa_amp_check=>tt_msg( ).
      DATA(lv_first) = VALUE string( ).
      LOOP AT lt_rows INTO DATA(lv_row) WHERE table_line IS NOT INITIAL.
        SPLIT lv_row AT '|' INTO DATA(lv_sev) DATA(lv_id) DATA(lv_no) DATA(lv_txt).
        APPEND VALUE #( severity = lv_sev msgid = lv_id msgno = lv_no text = lv_txt ) TO lt_t.
        IF lv_first IS INITIAL AND ( lv_sev = 'E' OR k-%param-Status = 'P' ).
          lv_first = lv_txt.
        ENDIF.
      ENDLOOP.
      APPEND VALUE #( %key-ItemUuid = k-ItemUuid
                      %target = VALUE #( FOR m IN lt_t INDEX INTO ix
                                         ( %cid = |R{ ix }| RunUuid = it-RunUuid LineNumber = it-LineNumber Source = 'S'
                                           Severity = m-severity MessageId = m-msgid MessageNumber = m-msgno
                                           MessageText = m-text SortNo = ix ) ) ) TO lt_new.
      MODIFY ENTITIES OF zr_cfa_amprun IN LOCAL MODE
        ENTITY Item UPDATE FIELDS ( Status ResultDocument MessageSummary PostedBy PostedAt )
        WITH VALUE #( ( %tky = k-%tky Status = k-%param-Status ResultDocument = k-%param-ResultDocument
                        MessageSummary = COND #( WHEN k-%param-Status = 'P' THEN |Posted { k-%param-ResultDocument }|
                                                 ELSE |Post failed: { lv_first }| )
                        PostedBy = COND #( WHEN k-%param-Status = 'P' THEN cl_abap_context_info=>get_user_technical_name( ) )
                        PostedAt = COND #( WHEN k-%param-Status = 'P' THEN utclong_current( ) ) ) )
        ENTITY Item CREATE BY \_Message
          FIELDS ( RunUuid LineNumber Source Severity MessageId MessageNumber MessageText SortNo ) WITH lt_new.
    ENDLOOP.
    READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Item ALL FIELDS WITH CORRESPONDING #( keys ) RESULT DATA(res).
    result = VALUE #( FOR x IN res ( %tky = x-%tky %param = x ) ).
  ENDMETHOD.

  METHOD resetstatus.
    READ ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Item FIELDS ( Status ) WITH CORRESPONDING #( keys ) RESULT DATA(items).
    MODIFY ENTITIES OF zr_cfa_amprun IN LOCAL MODE
      ENTITY Item UPDATE FIELDS ( Status MessageSummary )
      WITH VALUE #( FOR i IN items WHERE ( Status <> 'P' ) ( %tky = i-%tky Status = '' MessageSummary = 'Changed - simulate again' ) ).
  ENDMETHOD.

ENDCLASS.