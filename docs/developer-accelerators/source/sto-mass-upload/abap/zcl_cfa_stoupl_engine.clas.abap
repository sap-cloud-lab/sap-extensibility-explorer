CLASS zcl_cfa_stoupl_engine DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    CONSTANTS:
      c_sto_type        TYPE c LENGTH 4  VALUE 'UD',
      c_company         TYPE c LENGTH 4  VALUE '2000',
      c_supplying_plant TYPE c LENGTH 4  VALUE '2000',
      c_purch_org       TYPE c LENGTH 4  VALUE '2000',
      c_currency        TYPE c LENGTH 5  VALUE 'AUD',
      c_sloc            TYPE c LENGTH 4  VALUE '0001',
      c_max_lines       TYPE i           VALUE 500,
      c_chunk_lines     TYPE i           VALUE 2000,
      c_max_chunks      TYPE i           VALUE 6.

    TYPES tt_item TYPE STANDARD TABLE OF zcfa_stoupl_itm WITH EMPTY KEY.
    TYPES ty_mode TYPE c LENGTH 1.

    "! Called from the save sequence of the upload run: queues the lines and starts background processing
    TYPES tt_uuid TYPE STANDARD TABLE OF sysuuid_x16 WITH EMPTY KEY.

    "! Lines selected for posting in the current request (filled by the postSequence action, read at save)
    CLASS-DATA gt_post_items TYPE tt_uuid.

    CLASS-METHODS start
      IMPORTING iv_run_uuid TYPE sysuuid_x16
                iv_mode     TYPE ty_mode
                it_items    TYPE tt_uuid OPTIONAL.

    "! Background processing of one chunk: C = check (simulation), P = post checked lines,
    "! A = check and post on upload (STOs with errors stay held), S = post the selected STOs
    METHODS process
      IMPORTING iv_run_uuid TYPE sysuuid_x16
                iv_mode     TYPE ty_mode
                iv_chunk    TYPE i
                iv_chunks   TYPE i.

    "! Recount the lines and set the run status
    CLASS-METHODS finalize_run
      IMPORTING iv_run_uuid TYPE sysuuid_x16
                iv_mode     TYPE ty_mode
                iv_commit   TYPE abap_bool DEFAULT abap_true.

  PRIVATE SECTION.
    TYPES tt_pgm TYPE STANDARD TABLE OF zcfa_stoupl_pgm WITH EMPTY KEY.
    TYPES: BEGIN OF ty_flag,
             product TYPE c LENGTH 40,
             plant   TYPE c LENGTH 4,
             flag    TYPE abap_boolean,
           END OF ty_flag.
    DATA mt_pgm TYPE tt_pgm.

    "! One SAP message as ME21N shows it: group (H header, I item, S schedule line, A account assignment), type, ID, text
    TYPES: BEGIN OF ty_log,
             row_no   TYPE i,
             kind     TYPE c LENGTH 1,
             severity TYPE c LENGTH 1,
             msgid    TYPE c LENGTH 20,
             msgno    TYPE n LENGTH 3,
             text     TYPE string,
           END OF ty_log,
           tt_log TYPE STANDARD TABLE OF ty_log WITH EMPTY KEY.
    CLASS-DATA gt_log TYPE tt_log.

    METHODS precheck
      CHANGING  ct_group     TYPE tt_item
      RETURNING VALUE(rv_ok) TYPE abap_bool.
    METHODS process_group
      IMPORTING iv_mode  TYPE ty_mode
      CHANGING  ct_group TYPE tt_item.
    CLASS-METHODS add_msg
      IMPORTING iv_text TYPE string
      CHANGING  cs_item TYPE zcfa_stoupl_itm.
    CLASS-METHODS row_of_cid
      IMPORTING iv_cid       TYPE string
      RETURNING VALUE(rv_row) TYPE i.
    CLASS-METHODS log_sap
      IMPORTING iv_row  TYPE i
                iv_kind TYPE c
                io_msg  TYPE REF TO if_abap_behv_message.
    CLASS-METHODS set_line
      IMPORTING iv_row    TYPE i
                io_msg    TYPE REF TO if_abap_behv_message
      CHANGING  ct_group  TYPE tt_item
                cv_error  TYPE abap_bool.
    CLASS-METHODS first_error
      IMPORTING iv_kind        TYPE c
      RETURNING VALUE(rv_text) TYPE string.
    CLASS-METHODS save_log
      IMPORTING it_group TYPE tt_item.
    "! After the STO is saved: writes the delivery address keyed on the line to the STO item,
    "! through the purchase order service (the STO service only reads the address)
    METHODS set_delivery_address
      CHANGING ct_group TYPE tt_item.
    CLASS-METHODS has_address
      IMPORTING is_item      TYPE zcfa_stoupl_itm
      RETURNING VALUE(rv_on) TYPE abap_bool.
ENDCLASS.



CLASS zcl_cfa_stoupl_engine IMPLEMENTATION.

  METHOD start.
    DATA lt_lines TYPE tt_item.
    SELECT item_uuid, seq_no, status FROM zcfa_stoupl_itm WHERE run_uuid = @iv_run_uuid
      INTO CORRESPONDING FIELDS OF TABLE @lt_lines.

    " Decide which lines take part: check = everything not posted; post = only sequences fully checked OK
    DATA lt_seq_bad TYPE SORTED TABLE OF i WITH UNIQUE KEY table_line.
    IF iv_mode = 'P'.
      LOOP AT lt_lines INTO DATA(ls_l) WHERE status <> 'S' AND status <> 'W' AND status <> 'P'.
        INSERT ls_l-seq_no INTO TABLE lt_seq_bad.
      ENDLOOP.
    ENDIF.
    DATA lv_count TYPE i.
    LOOP AT lt_lines ASSIGNING FIELD-SYMBOL(<l>) WHERE status <> 'P'.
      IF iv_mode = 'P' AND line_exists( lt_seq_bad[ table_line = <l>-seq_no ] ).
        CONTINUE.
      ENDIF.
      " S = post the STOs the user selected (their lines are passed in from the save sequence)
      IF iv_mode = 'S' AND NOT line_exists( it_items[ table_line = <l>-item_uuid ] ).
        CONTINUE.
      ENDIF.
      UPDATE zcfa_stoupl_itm SET status = 'Q' WHERE item_uuid = @<l>-item_uuid.
      lv_count += 1.
    ENDLOOP.

    IF lv_count = 0.
      UPDATE zcfa_stoupl_run
         SET job_mode = ' ',
             status_text = @( COND string( WHEN iv_mode CA 'PS'
                                           THEN 'Nothing to post: no sequence is fully checked OK. Fix the errors and choose Check.'
                                           ELSE 'Nothing to check: all lines are already posted.' ) )
       WHERE run_uuid = @iv_run_uuid.
      " called from the save sequence: no COMMIT here
      finalize_run( iv_run_uuid = iv_run_uuid iv_mode = ' ' iv_commit = abap_false ).
      RETURN.
    ENDIF.

    DATA(lv_chunks) = COND i( WHEN lv_count <= c_chunk_lines THEN 1
                              ELSE nmin( val1 = c_max_chunks val2 = ( lv_count + c_chunk_lines - 1 ) DIV c_chunk_lines ) ).
    DO lv_chunks TIMES.
      DATA(lv_chunk) = sy-index - 1.
      TRY.
          DATA(lo_process) = cl_bgmc_process_factory=>get_default( )->create( ).
          lo_process->set_name( |IHS STO upload { iv_mode } { lv_chunk + 1 }/{ lv_chunks }| ).
          lo_process->set_operation_tx_uncontrolled( NEW zcl_cfa_stoupl_op( iv_run_uuid = iv_run_uuid
                                                                              iv_mode     = iv_mode
                                                                              iv_chunk    = lv_chunk
                                                                              iv_chunks   = lv_chunks ) ).
          lo_process->save_for_execution( ).
        CATCH cx_bgmc INTO DATA(lx_bgmc).
          UPDATE zcfa_stoupl_itm SET status = ' ' WHERE run_uuid = @iv_run_uuid AND status = 'Q'.
          UPDATE zcfa_stoupl_run
             SET job_mode = ' ', status = 'N',
                 status_text = @( |Background processing could not start: { lx_bgmc->get_text( ) }| )
           WHERE run_uuid = @iv_run_uuid.
          RETURN.
      ENDTRY.
    ENDDO.
  ENDMETHOD.


  METHOD process.
    DATA lt_items TYPE tt_item.
    " the whole line is processed, updated and written back, so every field is needed
    SELECT * FROM zcfa_stoupl_itm                       "#EC CI_ALL_FIELDS_NEEDED
      WHERE run_uuid = @iv_run_uuid AND ( status = 'Q' OR status = 'R' )
      ORDER BY seq_no, row_no
      INTO TABLE @lt_items.

    " plant to purchasing group rows, only for the plants in this run
    CLEAR mt_pgm.
    SELECT plant, purch_group, is_default FROM zcfa_stoupl_pgm
      WHERE plant IN ( SELECT plant FROM zcfa_stoupl_itm
                         WHERE run_uuid = @iv_run_uuid AND ( status = 'Q' OR status = 'R' ) )
      INTO CORRESPONDING FIELDS OF TABLE @mt_pgm.

    DATA lt_seq TYPE SORTED TABLE OF i WITH UNIQUE KEY table_line.
    LOOP AT lt_items INTO DATA(ls_item).
      INSERT ls_item-seq_no INTO TABLE lt_seq.
    ENDLOOP.

    DATA lv_ts TYPE timestampl.
    DATA(lv_user) = cl_abap_context_info=>get_user_technical_name( ).

    LOOP AT lt_seq INTO DATA(lv_seq).
      IF ( sy-tabix - 1 ) MOD iv_chunks <> iv_chunk.
        CONTINUE.
      ENDIF.
      DATA(lt_group) = VALUE tt_item( FOR i IN lt_items WHERE ( seq_no = lv_seq ) ( i ) ).
      CLEAR gt_log.

      TRY.
          process_group( EXPORTING iv_mode = iv_mode CHANGING ct_group = lt_group ).
        CATCH cx_root INTO DATA(lx_root).
          LOOP AT lt_group ASSIGNING FIELD-SYMBOL(<g>).
            <g>-status  = 'E'.
            <g>-message = |Technical error: { lx_root->get_text( ) }|.
          ENDLOOP.
          APPEND VALUE #( kind = 'H' severity = 'E' text = |Technical error: { lx_root->get_text( ) }| ) TO gt_log.
      ENDTRY.

      GET TIME STAMP FIELD lv_ts.
      LOOP AT lt_group INTO DATA(ls_g).
        UPDATE zcfa_stoupl_itm
           SET status = @ls_g-status, message = @ls_g-message, derived_pgrp = @ls_g-derived_pgrp,
               order_type = @ls_g-order_type, product = @ls_g-product,
               dlv_country = @ls_g-dlv_country, dlv_region = @ls_g-dlv_region,
               sto = @ls_g-sto, sto_item = @ls_g-sto_item,
               last_changed_by = @lv_user, last_changed_at = @lv_ts, local_last_changed_at = @lv_ts
         WHERE item_uuid = @ls_g-item_uuid.
      ENDLOOP.
      save_log( lt_group ).
      COMMIT WORK.
    ENDLOOP.

    finalize_run( iv_run_uuid = iv_run_uuid iv_mode = iv_mode ).
  ENDMETHOD.


  METHOD finalize_run.
    SELECT status, sto FROM zcfa_stoupl_itm WHERE run_uuid = @iv_run_uuid INTO TABLE @DATA(lt).
    DATA(lv_total) = lines( lt ).
    DATA: lv_ok TYPE i, lv_warn TYPE i, lv_err TYPE i, lv_posted TYPE i, lv_queued TYPE i.
    DATA lt_sto TYPE SORTED TABLE OF zcfa_stoupl_itm-sto WITH UNIQUE KEY table_line.
    LOOP AT lt INTO DATA(ls).
      CASE ls-status.
        WHEN 'S'. lv_ok += 1.
        WHEN 'W'. lv_warn += 1.
        WHEN 'E'. lv_err += 1.
        WHEN 'P'. lv_posted += 1.
          IF ls-sto IS NOT INITIAL.
            INSERT ls-sto INTO TABLE lt_sto.
          ENDIF.
        WHEN 'Q' OR 'R'. lv_queued += 1.
      ENDCASE.
    ENDLOOP.

    DATA(lv_status) = COND ty_mode( WHEN lv_queued > 0 THEN 'Q'
                                  WHEN lv_total > 0 AND lv_posted = lv_total THEN 'P'
                                  WHEN lv_posted > 0 THEN 'X'
                                  WHEN lv_err > 0 THEN 'E'
                                  WHEN lv_total > 0 AND lv_ok + lv_warn = lv_total THEN 'C'
                                  ELSE 'N' ).
    DATA(lv_text) = COND string(
      WHEN lv_queued > 0 THEN |Processing: { lv_queued } lines still to go.|
      WHEN iv_mode CA 'PAS' THEN |Posting finished: { lines( lt_sto ) } STOs created. { lv_posted } of { lv_total } lines posted, { lv_err } with errors.|
      WHEN iv_mode = 'C' THEN |Check finished: { lv_ok } OK, { lv_warn } with warnings, { lv_err } with errors.|
      ELSE || ).

    DATA lv_ts TYPE timestampl.
    GET TIME STAMP FIELD lv_ts.
    IF lv_text IS INITIAL.
      UPDATE zcfa_stoupl_run
         SET status = @lv_status, total_lines = @lv_total, ok_lines = @lv_ok, warning_lines = @lv_warn,
             error_lines = @lv_err, posted_lines = @lv_posted, sto_count = @( lines( lt_sto ) ),
             last_changed_at = @lv_ts, local_last_changed_at = @lv_ts
       WHERE run_uuid = @iv_run_uuid.
    ELSE.
      UPDATE zcfa_stoupl_run
         SET status = @lv_status, total_lines = @lv_total, ok_lines = @lv_ok, warning_lines = @lv_warn,
             error_lines = @lv_err, posted_lines = @lv_posted, sto_count = @( lines( lt_sto ) ),
             job_mode = @( COND ty_mode( WHEN lv_queued > 0 THEN iv_mode ELSE ' ' ) ),
             status_text = @lv_text, processed_at = @( utclong_current( ) ),
             last_changed_at = @lv_ts, local_last_changed_at = @lv_ts
       WHERE run_uuid = @iv_run_uuid.
    ENDIF.
    IF iv_commit = abap_true.
      COMMIT WORK.
    ENDIF.
  ENDMETHOD.


  METHOD precheck.
    rv_ok = abap_true.
    DATA(lv_seq) = ct_group[ 1 ]-seq_no.
    DATA lt_pgrp TYPE SORTED TABLE OF zcfa_stoupl_itm-derived_pgrp WITH UNIQUE KEY table_line.

    LOOP AT ct_group ASSIGNING FIELD-SYMBOL(<l>).
      CLEAR: <l>-message, <l>-derived_pgrp, <l>-sto, <l>-sto_item.
      <l>-status     = ' '.
      <l>-product    = to_upper( condense( <l>-product ) ).
      <l>-order_type = zcl_cfa_stoupl_xlsx=>normalise_order_type( <l>-order_type ).
      " cost centre, G/L and purchasing group are kept with leading zeros, whatever screen or file they came from
      <l>-cost_center = zcl_cfa_stoupl_xlsx=>alpha_in( iv_value = to_upper( <l>-cost_center ) iv_length = 10 ).
      <l>-gl_account  = zcl_cfa_stoupl_xlsx=>alpha_in( iv_value = <l>-gl_account iv_length = 10 ).
      <l>-purch_group = zcl_cfa_stoupl_xlsx=>alpha_in( iv_value = <l>-purch_group iv_length = 3 ).

      IF <l>-seq_no <= 0.
        add_msg( EXPORTING iv_text = 'Enter a whole number greater than 0 in Sequence.' CHANGING cs_item = <l> ).
      ENDIF.
      IF <l>-order_type <> 'Inventory' AND <l>-order_type <> 'Consumables'.
        add_msg( EXPORTING iv_text = 'Order Type must be Inventory or Consumables.' CHANGING cs_item = <l> ).
      ENDIF.
      IF <l>-product IS INITIAL.
        add_msg( EXPORTING iv_text = 'Enter a Product Number.' CHANGING cs_item = <l> ).
      ENDIF.
      IF <l>-plant IS INITIAL.
        add_msg( EXPORTING iv_text = 'Enter the receiving Plant.' CHANGING cs_item = <l> ).
      ENDIF.
      IF <l>-po_qty <= 0.
        add_msg( EXPORTING iv_text = 'Enter a PO Quantity greater than zero.' CHANGING cs_item = <l> ).
      ENDIF.
      IF <l>-order_type = 'Consumables'.
        IF <l>-cost_center IS INITIAL AND <l>-wbs_element IS INITIAL.
          add_msg( EXPORTING iv_text = 'Consumables need a Cost Center or a WBS Element.' CHANGING cs_item = <l> ).
        ELSEIF <l>-cost_center IS NOT INITIAL AND <l>-wbs_element IS NOT INITIAL.
          add_msg( EXPORTING iv_text = 'Enter a Cost Center or a WBS Element, not both.' CHANGING cs_item = <l> ).
        ENDIF.
        IF <l>-gl_account IS INITIAL.
          add_msg( EXPORTING iv_text = 'Consumables need a G/L Account.' CHANGING cs_item = <l> ).
        ENDIF.
      ENDIF.

      " Optional delivery address: blank = the plant address; if any part is keyed the main parts are needed
      IF has_address( <l> ) = abap_true.
        <l>-dlv_country = COND #( WHEN <l>-dlv_country IS INITIAL THEN 'AU' ELSE to_upper( condense( <l>-dlv_country ) ) ).
        <l>-dlv_region  = to_upper( condense( <l>-dlv_region ) ).
        IF <l>-dlv_name1 IS INITIAL OR <l>-dlv_street IS INITIAL OR <l>-dlv_city IS INITIAL OR <l>-dlv_postcode IS INITIAL.
          add_msg( EXPORTING iv_text = 'Delivery address: enter Name, Street, Suburb and Postcode (or leave all address columns blank to use the plant address).' CHANGING cs_item = <l> ).
        ENDIF.
        IF <l>-dlv_country = 'AU'.
          IF <l>-dlv_postcode IS NOT INITIAL AND ( strlen( condense( <l>-dlv_postcode ) ) <> 4 OR NOT condense( <l>-dlv_postcode ) CO '0123456789' ).
            add_msg( EXPORTING iv_text = |Delivery address: postcode { <l>-dlv_postcode } is not a 4-digit Australian postcode.| CHANGING cs_item = <l> ).
          ENDIF.
          IF <l>-dlv_region IS NOT INITIAL AND NOT matches( val = <l>-dlv_region pcre = `VIC|NSW|QLD|SA|WA|TAS|NT|ACT` ).
            add_msg( EXPORTING iv_text = |Delivery address: state { <l>-dlv_region } is not valid (use VIC, NSW, QLD, SA, WA, TAS, NT or ACT).| CHANGING cs_item = <l> ).
          ENDIF.
        ENDIF.
      ENDIF.

      " Purchasing group from the plant (same rule as the current app)
      IF <l>-plant IS NOT INITIAL.
        DATA(lt_map) = VALUE tt_pgm( FOR m IN mt_pgm WHERE ( plant = <l>-plant ) ( m ) ).
        DATA(lv_list) = REDUCE string( INIT s = || FOR m2 IN lt_map NEXT s = COND #( WHEN s IS INITIAL THEN m2-purch_group ELSE |{ s }, { m2-purch_group }| ) ).
        CASE lines( lt_map ).
          WHEN 0.
            add_msg( EXPORTING iv_text = |Plant { <l>-plant } has no purchasing group in the Plant to Purchasing Group list.| CHANGING cs_item = <l> ).
          WHEN 1.
            <l>-derived_pgrp = lt_map[ 1 ]-purch_group.
          WHEN OTHERS.
            IF <l>-purch_group IS NOT INITIAL.
              IF line_exists( lt_map[ purch_group = <l>-purch_group ] ).
                <l>-derived_pgrp = <l>-purch_group.
              ELSE.
                add_msg( EXPORTING iv_text = |Purchasing Group { <l>-purch_group } is not valid for plant { <l>-plant } (valid: { lv_list }).| CHANGING cs_item = <l> ).
              ENDIF.
            ELSE.
              READ TABLE lt_map INTO DATA(ls_def) WITH KEY is_default = abap_true.
              IF sy-subrc = 0.
                <l>-derived_pgrp = ls_def-purch_group.
              ELSE.
                add_msg( EXPORTING iv_text = |Plant { <l>-plant } has several purchasing groups ({ lv_list }). Enter one in Purchasing Group.| CHANGING cs_item = <l> ).
              ENDIF.
            ENDIF.
        ENDCASE.
        IF <l>-derived_pgrp IS NOT INITIAL.
          INSERT <l>-derived_pgrp INTO TABLE lt_pgrp.
        ENDIF.
      ENDIF.
    ENDLOOP.

    IF lines( lt_pgrp ) > 1.
      DATA(lv_pg) = REDUCE string( INIT s = || FOR p IN lt_pgrp NEXT s = COND #( WHEN s IS INITIAL THEN p ELSE |{ s }, { p }| ) ).
      LOOP AT ct_group ASSIGNING <l>.
        add_msg( EXPORTING iv_text = |The lines of sequence { lv_seq } resolve to different purchasing groups ({ lv_pg }). One STO has one purchasing group.| CHANGING cs_item = <l> ).
      ENDLOOP.
    ENDIF.
    IF lines( ct_group ) > c_max_lines.
      LOOP AT ct_group ASSIGNING <l>.
        add_msg( EXPORTING iv_text = |Sequence { lv_seq } has { lines( ct_group ) } lines. One STO can have at most { c_max_lines }.| CHANGING cs_item = <l> ).
      ENDLOOP.
    ENDIF.

    IF line_exists( ct_group[ status = 'E' ] ).
      rv_ok = abap_false.
      LOOP AT ct_group ASSIGNING <l> WHERE status <> 'E'.
        <l>-status  = 'E'.
        <l>-message = |Not processed: another line of sequence { lv_seq } has an error.|.
      ENDLOOP.
      RETURN.
    ENDIF.

    " Warning (as in STO Metrics): a product flagged as consumable at the plant but ordered as Inventory
    DATA lt_flag TYPE STANDARD TABLE OF ty_flag WITH EMPTY KEY.
    SELECT Product, Plant, yy1_consumptionindicat_plt AS flag
      FROM i_productplantbasic
      FOR ALL ENTRIES IN @ct_group
      WHERE Product = @ct_group-product AND Plant = @ct_group-plant
      INTO CORRESPONDING FIELDS OF TABLE @lt_flag.
    LOOP AT ct_group ASSIGNING <l> WHERE order_type = 'Inventory'.
      READ TABLE lt_flag INTO DATA(ls_flag) WITH KEY product = <l>-product plant = <l>-plant.
      IF sy-subrc = 0 AND ls_flag-flag = abap_true.
        <l>-status  = 'W'.
        <l>-message = |{ <l>-product } is a consumable at plant { <l>-plant } but is ordered as Inventory (no cost object).|.
        APPEND VALUE #( row_no = <l>-row_no kind = 'I' severity = 'W' text = <l>-message ) TO gt_log.
      ENDIF.
    ENDLOOP.
  ENDMETHOD.


  METHOD process_group.
    IF precheck( CHANGING ct_group = ct_group ) = abap_false.
      RETURN.
    ENDIF.

    DATA(ls_first) = ct_group[ 1 ].

    SELECT Product, BaseUnit FROM i_product
      FOR ALL ENTRIES IN @ct_group
      WHERE Product = @ct_group-product
      INTO TABLE @DATA(lt_unit).

    DATA lt_hdr  TYPE TABLE FOR CREATE i_stocktransportordertp.
    DATA lt_itm  TYPE TABLE FOR CREATE i_stocktransportordertp\_StockTransportOrderItem.
    DATA lt_note TYPE TABLE FOR CREATE i_stocktransportorderitemtp\_STOItemNote.
    DATA lt_acc  TYPE TABLE FOR CREATE i_stocktransportorderitemtp\_STOAccountAssignment.

    APPEND VALUE #( %cid                    = 'H'
                    StockTransportOrderType = c_sto_type
                    CompanyCode             = c_company
                    PurchasingOrganization  = c_purch_org
                    PurchasingGroup         = ls_first-derived_pgrp
                    SupplyingPlant          = c_supplying_plant
                    DocumentCurrency        = c_currency ) TO lt_hdr.

    APPEND VALUE #( %cid_ref = 'H'
                    %target  = VALUE #( FOR g IN ct_group
                                        ( %cid                      = |I{ g-row_no }|
                                          Plant                     = g-plant
                                          Product                   = g-product
                                          OrderQuantity             = g-po_qty
                                          OrderQuantityUnit         = VALUE #( lt_unit[ Product = g-product ]-BaseUnit OPTIONAL )
                                          StorageLocation           = c_sloc
                                          AccountAssignmentCategory = COND #( WHEN g-order_type = 'Consumables' AND g-cost_center IS NOT INITIAL THEN 'K'
                                                                              WHEN g-order_type = 'Consumables' THEN 'P'
                                                                              ELSE '' ) ) ) ) TO lt_itm.

    LOOP AT ct_group INTO DATA(ls_g).
      IF ls_g-item_text IS NOT INITIAL.
        APPEND VALUE #( %cid_ref = |I{ ls_g-row_no }|
                        %target  = VALUE #( ( %cid = |N1-{ ls_g-row_no }| TextObjectType = 'F01' Language = 'E' PlainLongText = ls_g-item_text )
                                            ( %cid = |N4-{ ls_g-row_no }| TextObjectType = 'F04' Language = 'E' PlainLongText = ls_g-item_text ) ) ) TO lt_note.
      ENDIF.
      IF ls_g-order_type = 'Consumables'.
        APPEND VALUE #( %cid_ref = |I{ ls_g-row_no }|
                        %target  = VALUE #( ( %cid                 = |A{ ls_g-row_no }|
                                              CostCenter           = ls_g-cost_center
                                              WBSElementExternalID = ls_g-wbs_element
                                              GLAccount            = ls_g-gl_account ) ) ) TO lt_acc.
      ENDIF.
    ENDLOOP.

    MODIFY ENTITIES OF i_stocktransportordertp
      ENTITY StockTransportOrder
        CREATE FIELDS ( StockTransportOrderType CompanyCode PurchasingOrganization PurchasingGroup SupplyingPlant DocumentCurrency )
        WITH lt_hdr
        CREATE BY \_StockTransportOrderItem
        FIELDS ( Plant Product OrderQuantity OrderQuantityUnit StorageLocation AccountAssignmentCategory )
        WITH lt_itm
      ENTITY StockTransportOrderItem
        CREATE BY \_STOItemNote
        FIELDS ( TextObjectType Language PlainLongText )
        WITH lt_note
        CREATE BY \_STOAccountAssignment
        FIELDS ( CostCenter WBSElementExternalID GLAccount )
        WITH lt_acc
      MAPPED DATA(ls_mapped)
      FAILED DATA(ls_failed)
      REPORTED DATA(ls_reported).

    " ---- messages found while building the document (SAP checks master data here), one row each as in ME21N
    DATA lv_has_error TYPE abap_bool.
    LOOP AT ls_reported-stocktransportorder INTO DATA(ls_rh) WHERE %msg IS BOUND.
      log_sap( iv_row = 0 iv_kind = 'H' io_msg = ls_rh-%msg ).
      set_line( EXPORTING iv_row = 0 io_msg = ls_rh-%msg CHANGING ct_group = ct_group cv_error = lv_has_error ).
    ENDLOOP.
    LOOP AT ls_reported-stocktransportorderitem INTO DATA(ls_ri) WHERE %msg IS BOUND.
      DATA(lv_row) = row_of_cid( CONV string( ls_ri-%cid ) ).
      log_sap( iv_row = lv_row iv_kind = 'I' io_msg = ls_ri-%msg ).
      set_line( EXPORTING iv_row = lv_row io_msg = ls_ri-%msg CHANGING ct_group = ct_group cv_error = lv_has_error ).
    ENDLOOP.
    LOOP AT ls_reported-stoaccountassignment INTO DATA(ls_ra) WHERE %msg IS BOUND.
      lv_row = row_of_cid( CONV string( ls_ra-%cid ) ).
      log_sap( iv_row = lv_row iv_kind = 'A' io_msg = ls_ra-%msg ).
      set_line( EXPORTING iv_row = lv_row io_msg = ls_ra-%msg CHANGING ct_group = ct_group cv_error = lv_has_error ).
    ENDLOOP.
    LOOP AT ls_reported-%other INTO DATA(lo_other).
      log_sap( iv_row = 0 iv_kind = 'H' io_msg = lo_other ).
      set_line( EXPORTING iv_row = 0 io_msg = lo_other CHANGING ct_group = ct_group cv_error = lv_has_error ).
    ENDLOOP.

    IF ls_failed IS NOT INITIAL OR lv_has_error = abap_true.
      ROLLBACK ENTITIES.
      DATA(lv_hdr) = first_error( 'H' ).
      IF lv_hdr IS INITIAL AND NOT line_exists( gt_log[ severity = 'E' ] ).
        lv_hdr = |SAP rejected sequence { ls_first-seq_no }.|.
        APPEND VALUE #( kind = 'H' severity = 'E' text = lv_hdr ) TO gt_log.
      ENDIF.
      LOOP AT ct_group ASSIGNING FIELD-SYMBOL(<t>).
        IF <t>-status <> 'E'.
          <t>-message = COND #( WHEN lv_hdr IS NOT INITIAL THEN lv_hdr ELSE first_error( 'I' ) ).
        ENDIF.
        <t>-status = 'E'.
      ENDLOOP.
      RETURN.
    ENDIF.

    IF iv_mode = 'C'.
      " ---- test run: SAP's save checks, nothing is saved
      COMMIT ENTITIES IN SIMULATION MODE
        RESPONSE OF i_stocktransportordertp
        FAILED DATA(ls_cfailed)
        REPORTED DATA(ls_creported).
      DATA(lv_rc) = sy-subrc.
      DATA lv_late_err TYPE abap_bool.
      LOOP AT ls_creported-stocktransportorder INTO DATA(ls_ch) WHERE %msg IS BOUND.
        log_sap( iv_row = 0 iv_kind = 'H' io_msg = ls_ch-%msg ).
        set_line( EXPORTING iv_row = 0 io_msg = ls_ch-%msg CHANGING ct_group = ct_group cv_error = lv_late_err ).
      ENDLOOP.
      LOOP AT ls_creported-stocktransportorderitem INTO DATA(ls_ci) WHERE %msg IS BOUND.
        " late phase: SAP returns the preliminary id only; map it back to the line via the create response
        READ TABLE ls_mapped-stocktransportorderitem INTO DATA(ls_mp1) WITH KEY %pid = ls_ci-%pid.
        lv_row = COND #( WHEN sy-subrc = 0 THEN row_of_cid( CONV string( ls_mp1-%cid ) ) ELSE 0 ).
        log_sap( iv_row = lv_row iv_kind = 'I' io_msg = ls_ci-%msg ).
        set_line( EXPORTING iv_row = lv_row io_msg = ls_ci-%msg CHANGING ct_group = ct_group cv_error = lv_late_err ).
      ENDLOOP.
      LOOP AT ls_creported-%other INTO DATA(lo_cother).
        log_sap( iv_row = 0 iv_kind = 'H' io_msg = lo_cother ).
        set_line( EXPORTING iv_row = 0 io_msg = lo_cother CHANGING ct_group = ct_group cv_error = lv_late_err ).
      ENDLOOP.
      ROLLBACK ENTITIES.

      DATA(lv_late_hdr) = first_error( 'H' ).
      LOOP AT ct_group ASSIGNING <t>.
        IF lv_rc <> 0 OR ls_cfailed IS NOT INITIAL OR lv_late_err = abap_true.
          IF <t>-status <> 'E'.
            <t>-message = COND #( WHEN lv_late_hdr IS NOT INITIAL THEN lv_late_hdr
                                  ELSE |SAP would not save sequence { ls_first-seq_no }.| ).
          ENDIF.
          <t>-status = 'E'.
        ELSEIF <t>-status = 'W'.
          " keep the warning
        ELSE.
          <t>-status  = 'S'.
          <t>-message = |OK - ready to post (purchasing group { <t>-derived_pgrp }).|.
        ENDIF.
      ENDLOOP.
      IF ( lv_rc <> 0 OR ls_cfailed IS NOT INITIAL ) AND NOT line_exists( gt_log[ severity = 'E' ] ).
        APPEND VALUE #( kind = 'H' severity = 'E' text = |SAP would not save sequence { ls_first-seq_no }.| ) TO gt_log.
      ENDIF.
      RETURN.
    ENDIF.

    " ---- post: real save, created by the user who started the run
    DATA lv_sto TYPE zcfa_stoupl_itm-sto.
    DATA lt_keys TYPE STANDARD TABLE OF zcfa_stoupl_itm WITH EMPTY KEY.
    COMMIT ENTITIES BEGIN
      RESPONSE OF i_stocktransportordertp
      FAILED DATA(ls_pfailed)
      REPORTED DATA(ls_preported).
    DATA(lv_prc) = sy-subrc.
    IF lv_prc = 0.
      " late numbering: the preliminary key (%pid + temporary key) is converted to the final number
      LOOP AT ls_mapped-stocktransportorder INTO DATA(ls_mh).
        CONVERT KEY OF i_stocktransportordertp FROM TEMPORARY VALUE #( %pid = ls_mh-%pid %tmp = ls_mh-%key ) TO DATA(ls_hkey).
        lv_sto = ls_hkey-StockTransportOrder.
      ENDLOOP.
      LOOP AT ls_mapped-stocktransportorderitem INTO DATA(ls_mi).
        CONVERT KEY OF i_stocktransportorderitemtp FROM TEMPORARY VALUE #( %pid = ls_mi-%pid %tmp = ls_mi-%key ) TO DATA(ls_ikey).
        APPEND VALUE #( row_no = row_of_cid( CONV string( ls_mi-%cid ) )
                        sto = ls_ikey-StockTransportOrder sto_item = ls_ikey-StockTransportOrderItem ) TO lt_keys.
      ENDLOOP.
    ENDIF.
    COMMIT ENTITIES END.

    IF lv_prc <> 0.
      DATA lv_perr TYPE abap_bool.
      LOOP AT ls_preported-stocktransportorder INTO DATA(ls_ph) WHERE %msg IS BOUND.
        log_sap( iv_row = 0 iv_kind = 'H' io_msg = ls_ph-%msg ).
        set_line( EXPORTING iv_row = 0 io_msg = ls_ph-%msg CHANGING ct_group = ct_group cv_error = lv_perr ).
      ENDLOOP.
      LOOP AT ls_preported-stocktransportorderitem INTO DATA(ls_pi) WHERE %msg IS BOUND.
        READ TABLE ls_mapped-stocktransportorderitem INTO DATA(ls_mp2) WITH KEY %pid = ls_pi-%pid.
        lv_row = COND #( WHEN sy-subrc = 0 THEN row_of_cid( CONV string( ls_mp2-%cid ) ) ELSE 0 ).
        log_sap( iv_row = lv_row iv_kind = 'I' io_msg = ls_pi-%msg ).
        set_line( EXPORTING iv_row = lv_row io_msg = ls_pi-%msg CHANGING ct_group = ct_group cv_error = lv_perr ).
      ENDLOOP.
      ROLLBACK ENTITIES.
      IF NOT line_exists( gt_log[ severity = 'E' ] ).
        APPEND VALUE #( kind = 'H' severity = 'E' text = |SAP did not save sequence { ls_first-seq_no }.| ) TO gt_log.
      ENDIF.
      DATA(lv_post_hdr) = first_error( 'H' ).
      LOOP AT ct_group ASSIGNING <t>.
        IF <t>-status <> 'E'.
          <t>-message = COND #( WHEN lv_post_hdr IS NOT INITIAL THEN lv_post_hdr ELSE first_error( 'I' ) ).
        ENDIF.
        <t>-status = 'E'.
      ENDLOOP.
      RETURN.
    ENDIF.

    LOOP AT ct_group ASSIGNING <t>.
      READ TABLE lt_keys INTO DATA(ls_k) WITH KEY row_no = <t>-row_no.
      <t>-status   = 'P'.
      <t>-sto      = COND #( WHEN ls_k-sto IS NOT INITIAL THEN ls_k-sto ELSE lv_sto ).
      <t>-sto_item = ls_k-sto_item.
      <t>-message  = |Posted: STO { <t>-sto } item { <t>-sto_item }.|.
      CLEAR ls_k.
    ENDLOOP.
    " as ME21N: a success message once the document is saved (warnings shown before posting stay in the log)
    DELETE gt_log WHERE severity = 'E'.
    INSERT VALUE #( kind = 'H' severity = 'S' text = |Stock transport order { lv_sto } created| ) INTO gt_log INDEX 1.

    " ---- delivery address keyed on the line (fire season: delivered somewhere other than the plant)
    IF line_exists( ct_group[ status = 'P' ] ).
      set_delivery_address( CHANGING ct_group = ct_group ).
    ENDIF.
  ENDMETHOD.


  METHOD add_msg.
    IF cs_item-status <> 'E' OR cs_item-message IS INITIAL.
      cs_item-message = substring( val = iv_text len = nmin( val1 = strlen( iv_text ) val2 = 1000 ) ).
    ENDIF.
    cs_item-status = 'E'.
    APPEND VALUE #( row_no = cs_item-row_no kind = 'I' severity = 'E' text = iv_text ) TO gt_log.
  ENDMETHOD.


  METHOD log_sap.
    DATA ls TYPE ty_log.
    ls-row_no = iv_row.
    ls-kind   = iv_kind.
    ls-severity = SWITCH #( io_msg->m_severity
                            WHEN if_abap_behv_message=>severity-error   THEN 'E'
                            WHEN if_abap_behv_message=>severity-warning THEN 'W'
                            WHEN if_abap_behv_message=>severity-success THEN 'S'
                            ELSE 'I' ).
    ls-text = io_msg->if_message~get_text( ).
    IF io_msg IS INSTANCE OF if_t100_message.
      DATA(lo_t100) = CAST if_t100_message( io_msg ).
      ls-msgid = lo_t100->t100key-msgid.
      ls-msgno = lo_t100->t100key-msgno.
    ENDIF.
    IF ls-text IS NOT INITIAL.
      APPEND ls TO gt_log.
    ENDIF.
  ENDMETHOD.


  METHOD set_line.
    DATA(lv_err) = xsdbool( io_msg->m_severity = if_abap_behv_message=>severity-error ).
    IF lv_err = abap_true.
      cv_error = abap_true.
    ENDIF.
    IF iv_row = 0.
      RETURN.
    ENDIF.
    READ TABLE ct_group ASSIGNING FIELD-SYMBOL(<t>) WITH KEY row_no = iv_row.
    IF sy-subrc <> 0.
      RETURN.
    ENDIF.
    IF lv_err = abap_true.
      IF <t>-status <> 'E'.
        <t>-message = io_msg->if_message~get_text( ).
      ENDIF.
      <t>-status = 'E'.
    ELSEIF io_msg->m_severity = if_abap_behv_message=>severity-warning AND <t>-status <> 'E'.
      IF <t>-status <> 'W'.
        <t>-message = io_msg->if_message~get_text( ).
      ENDIF.
      <t>-status = 'W'.
    ENDIF.
  ENDMETHOD.


  METHOD first_error.
    LOOP AT gt_log INTO DATA(ls) WHERE kind = iv_kind AND severity = 'E'.
      " SAP's follow-on header messages are not the cause
      IF ls-text CP '*contains no items*' OR ls-text CP '*on Header level cannot be processed*'.
        CONTINUE.
      ENDIF.
      rv_text = ls-text.
      RETURN.
    ENDLOOP.
  ENDMETHOD.


  METHOD save_log.
    IF it_group IS INITIAL.
      RETURN.
    ENDIF.
    DATA(ls_first) = it_group[ 1 ].
    DELETE FROM zcfa_stoupl_msg WHERE run_uuid = @ls_first-run_uuid AND seq_no = @ls_first-seq_no.

    " SAP's follow-on header messages add noise once the real error is known
    IF lines( gt_log ) > 1.
      DELETE gt_log WHERE kind = 'H' AND ( text CP '*contains no items*' OR text CP '*on Header level cannot be processed*' ).
    ENDIF.

    " SAP returns many item checks at header level; place them under the item as ME21N does
    " (schedule line for delivery-date checks, account assignment for cost object / funds checks)
    LOOP AT gt_log ASSIGNING FIELD-SYMBOL(<lg>) WHERE kind = 'H'.
      IF <lg>-msgid = 'MEPO' OR <lg>-text CP '*still contains faulty items*'.
        CONTINUE.
      ENDIF.
      DATA lv_itm TYPE i.
      DATA lv_r   TYPE i.
      CLEAR: lv_itm, lv_r.
      FIND FIRST OCCURRENCE OF PCRE '[Ii]tem\s+0*(\d+)' IN <lg>-text SUBMATCHES DATA(lv_num).
      IF sy-subrc = 0.
        lv_itm = lv_num.
      ENDIF.
      IF lv_itm > 0 AND lv_itm MOD 10 = 0 AND lv_itm DIV 10 <= lines( it_group ).
        lv_r = it_group[ lv_itm DIV 10 ]-row_no.
      ELSEIF lines( it_group ) = 1.
        lv_r = it_group[ 1 ]-row_no.
      ENDIF.
      IF lv_r = 0.
        CONTINUE.
      ENDIF.
      <lg>-row_no = lv_r.
      <lg>-kind = COND #( WHEN <lg>-text CP '*delivery date*' THEN 'S'
                          WHEN <lg>-msgid CP 'PSM*' OR <lg>-msgid CP 'FM*' OR <lg>-msgid CP 'KI*' OR <lg>-msgid CP 'KS*'
                            OR <lg>-text CP '*account assignment*' OR <lg>-text CP '*cost center*' THEN 'A'
                          ELSE 'I' ).
    ENDLOOP.

    DATA lt_db   TYPE STANDARD TABLE OF zcfa_stoupl_msg WITH EMPTY KEY.
    DATA lt_seen TYPE SORTED TABLE OF string WITH UNIQUE KEY table_line.
    DATA lv_sort TYPE i.
    DATA lv_item TYPE i.
    DATA lv_ts   TYPE timestampl.
    GET TIME STAMP FIELD lv_ts.
    LOOP AT gt_log INTO DATA(ls).
      " each message once per group, as in ME21N
      INSERT |{ ls-row_no }/{ ls-text }| INTO TABLE lt_seen.
      IF sy-subrc <> 0.
        CONTINUE.
      ENDIF.
      lv_sort += 1.
      CLEAR lv_item.
      IF ls-row_no > 0.
        " STO item number = position of the line in its sequence x 10
        LOOP AT it_group TRANSPORTING NO FIELDS WHERE row_no = ls-row_no.
          lv_item = sy-tabix * 10.
          EXIT.
        ENDLOOP.
      ENDIF.
      TRY.
          APPEND VALUE #( msg_uuid   = cl_system_uuid=>create_uuid_x16_static( )
                          run_uuid   = ls_first-run_uuid
                          seq_no     = ls_first-seq_no
                          row_no     = ls-row_no
                          item_no    = lv_item
                          kind       = ls-kind
                          severity   = ls-severity
                          msgid      = ls-msgid
                          msgno      = ls-msgno
                          text       = ls-text
                          sort_no    = lv_sort
                          created_at = lv_ts ) TO lt_db.
        CATCH cx_uuid_error.
          " no key could be generated: skip this message line
          CONTINUE.
      ENDTRY.
    ENDLOOP.
    IF lt_db IS NOT INITIAL.
      INSERT zcfa_stoupl_msg FROM TABLE @lt_db.
    ENDIF.
    CLEAR gt_log.
  ENDMETHOD.


  METHOD row_of_cid.
    " %cid values are I<row>, A<row>, N1-<row>, N4-<row>
    DATA(lv) = iv_cid.
    REPLACE ALL OCCURRENCES OF PCRE '^(N[14]-|[A-Z]+)' IN lv WITH ''.
    IF lv IS NOT INITIAL AND matches( val = lv pcre = '^\d+$' ).
      rv_row = CONV i( lv ).
    ENDIF.
  ENDMETHOD.

  METHOD has_address.
    rv_on = xsdbool( is_item-dlv_name1 IS NOT INITIAL OR is_item-dlv_name2 IS NOT INITIAL
                  OR is_item-dlv_street IS NOT INITIAL OR is_item-dlv_house_no IS NOT INITIAL
                  OR is_item-dlv_city IS NOT INITIAL OR is_item-dlv_postcode IS NOT INITIAL
                  OR is_item-dlv_region IS NOT INITIAL ).
  ENDMETHOD.


  METHOD set_delivery_address.
    LOOP AT ct_group ASSIGNING FIELD-SYMBOL(<l>) WHERE status = 'P' AND sto IS NOT INITIAL.
      IF has_address( <l> ) = abap_false.
        CONTINUE.
      ENDIF.
      DATA(lv_text) = |{ <l>-dlv_name1 }, { <l>-dlv_street } { <l>-dlv_house_no }, { <l>-dlv_city } { <l>-dlv_region } { <l>-dlv_postcode }|.
      DATA(lv_done) = abap_false.
      DATA(lv_why) = ||.

      " What the item points to today: its own (manual) address, or a shared one (plant / storage location)
      READ ENTITIES OF i_purchaseordertp_2
        ENTITY PurchaseOrderItem
          FIELDS ( ManualDeliveryAddressID ReferenceDeliveryAddressID )
          WITH VALUE #( ( PurchaseOrder = <l>-sto PurchaseOrderItem = <l>-sto_item ) )
          RESULT DATA(lt_itm)
        ENTITY PurchaseOrderItem BY \_DeliveryAddress
          ALL FIELDS
          WITH VALUE #( ( PurchaseOrder = <l>-sto PurchaseOrderItem = <l>-sto_item ) )
          RESULT DATA(lt_adr).
      READ TABLE lt_itm INTO DATA(ls_itm) INDEX 1.
      DATA(lv_before) = |own address '{ ls_itm-ManualDeliveryAddressID }', shared address '{ ls_itm-ReferenceDeliveryAddressID }', { lines( lt_adr ) } address row(s)|.

      " Option B: change the address row the item points to (as ME22N does). If that row is the
      " shared address, keep a copy first so it can be put back if SAP changes the shared address.
      DATA ls_row LIKE LINE OF lt_adr.
      DATA(lv_shared) = abap_false.
      CLEAR ls_row.
      IF ls_itm-ManualDeliveryAddressID IS NOT INITIAL.
        READ TABLE lt_adr INTO ls_row WITH KEY DeliveryAddressID = ls_itm-ManualDeliveryAddressID.
      ELSE.
        lv_shared = abap_true.
        READ TABLE lt_adr INTO ls_row WITH KEY DeliveryAddressID = ls_itm-ReferenceDeliveryAddressID.
        IF sy-subrc <> 0.
          READ TABLE lt_adr INTO ls_row INDEX 1.
        ENDIF.
      ENDIF.
      DATA(ls_keep) = ls_row.
      IF ls_row IS INITIAL.
        lv_why = |no address row found on the item ({ lv_before })|.
      ELSE.
        lv_before = |{ lv_before }; address { ls_keep-DeliveryAddressID } was { ls_keep-OrganizationName1 }, { ls_keep-StreetName } { ls_keep-HouseNumber }, { ls_keep-CityName } { ls_keep-PostalCode }|.
        MODIFY ENTITIES OF i_purchaseordertp_2
          ENTITY PurOrderItemDeliveryAddress UPDATE
          FIELDS ( OrganizationName1 OrganizationName2 StreetName HouseNumber CityName PostalCode Region Country )
          WITH VALUE #( ( %tky              = ls_row-%tky
                          OrganizationName1 = <l>-dlv_name1
                          OrganizationName2 = <l>-dlv_name2
                          StreetName        = <l>-dlv_street
                          HouseNumber       = <l>-dlv_house_no
                          CityName          = <l>-dlv_city
                          PostalCode        = <l>-dlv_postcode
                          Region            = <l>-dlv_region
                          Country           = <l>-dlv_country ) )
          FAILED DATA(ls_mfailed)
          REPORTED DATA(ls_mreported).
      ENDIF.

      IF lv_why IS INITIAL.
        IF ls_mfailed IS INITIAL.
          COMMIT ENTITIES RESPONSE OF i_purchaseordertp_2
            FAILED DATA(ls_cfailed)
            REPORTED DATA(ls_creported).
          IF sy-subrc = 0 AND ls_cfailed IS INITIAL.
            lv_done = abap_true.
          ELSE.
            LOOP AT ls_creported-purorderitemdeliveryaddress INTO DATA(ls_cr) WHERE %msg IS BOUND.
              lv_why = ls_cr-%msg->if_message~get_text( ).
              EXIT.
            ENDLOOP.
            IF lv_why IS INITIAL.
              LOOP AT ls_creported-purchaseorderitem INTO DATA(ls_ci) WHERE %msg IS BOUND.
                lv_why = ls_ci-%msg->if_message~get_text( ).
                EXIT.
              ENDLOOP.
            ENDIF.
            ROLLBACK ENTITIES.
          ENDIF.
        ELSE.
          LOOP AT ls_mreported-purorderitemdeliveryaddress INTO DATA(ls_mr) WHERE %msg IS BOUND.
            lv_why = ls_mr-%msg->if_message~get_text( ).
            EXIT.
          ENDLOOP.
          IF lv_why IS INITIAL.
            LOOP AT ls_mreported-purchaseorderitem INTO DATA(ls_mi) WHERE %msg IS BOUND.
              lv_why = ls_mi-%msg->if_message~get_text( ).
              EXIT.
            ENDLOOP.
          ENDIF.
          ROLLBACK ENTITIES.
        ENDIF.
      ENDIF.

      " Check what SAP actually kept on the item, not just that the call returned without error
      IF lv_done = abap_true.
        READ ENTITIES OF i_purchaseordertp_2
          ENTITY PurchaseOrderItem
            FIELDS ( ManualDeliveryAddressID ReferenceDeliveryAddressID )
            WITH VALUE #( ( PurchaseOrder = <l>-sto PurchaseOrderItem = <l>-sto_item ) )
            RESULT DATA(lt_after)
          ENTITY PurchaseOrderItem BY \_DeliveryAddress
            ALL FIELDS
            WITH VALUE #( ( PurchaseOrder = <l>-sto PurchaseOrderItem = <l>-sto_item ) )
            RESULT DATA(lt_adr_after).
        READ TABLE lt_after INTO DATA(ls_after) INDEX 1.
        DATA(lv_after) = |own address '{ ls_after-ManualDeliveryAddressID }', shared address '{ ls_after-ReferenceDeliveryAddressID }'|.
        IF lv_shared = abap_true AND ls_after-ManualDeliveryAddressID IS INITIAL.
          lv_done = abap_false.
          READ TABLE lt_adr_after INTO DATA(ls_chk) WITH KEY DeliveryAddressID = ls_keep-DeliveryAddressID.
          IF sy-subrc = 0 AND ls_chk-StreetName = <l>-dlv_street AND ls_chk-CityName = <l>-dlv_city.
            " SAP changed the shared address itself - put it back straight away
            MODIFY ENTITIES OF i_purchaseordertp_2
              ENTITY PurOrderItemDeliveryAddress UPDATE
              FIELDS ( OrganizationName1 OrganizationName2 StreetName HouseNumber CityName PostalCode Region Country )
              WITH VALUE #( ( %tky              = ls_chk-%tky
                              OrganizationName1 = ls_keep-OrganizationName1
                              OrganizationName2 = ls_keep-OrganizationName2
                              StreetName        = ls_keep-StreetName
                              HouseNumber       = ls_keep-HouseNumber
                              CityName          = ls_keep-CityName
                              PostalCode        = ls_keep-PostalCode
                              Region            = ls_keep-Region
                              Country           = ls_keep-Country ) )
              FAILED DATA(ls_rfailed)
              REPORTED DATA(ls_rreported).
            DATA(lv_restored) = abap_false.
            IF ls_rfailed IS INITIAL.
              COMMIT ENTITIES RESPONSE OF i_purchaseordertp_2
                FAILED DATA(ls_rcfailed)
                REPORTED DATA(ls_rcreported).
              IF sy-subrc = 0 AND ls_rcfailed IS INITIAL.
                lv_restored = abap_true.
              ELSE.
                ROLLBACK ENTITIES.
              ENDIF.
            ELSE.
              ROLLBACK ENTITIES.
            ENDIF.
            lv_why = COND #( WHEN lv_restored = abap_true
                             THEN |SAP changed shared address { ls_keep-DeliveryAddressID } instead of giving the item its own; it has been put back. Before: { lv_before }|
                             ELSE |SAP changed shared address { ls_keep-DeliveryAddressID } and it could NOT be put back - | &&
                                  |restore it to { ls_keep-OrganizationName1 }, { ls_keep-StreetName } { ls_keep-HouseNumber }, | &&
                                  |{ ls_keep-CityName } { ls_keep-PostalCode }| ).
            CLEAR: ls_rfailed, ls_rreported, ls_rcfailed, ls_rcreported.
          ELSE.
            lv_why = |SAP accepted the address but did not keep it. Before: { lv_before }. After: { lv_after }|.
          ENDIF.
          CLEAR ls_chk.
        ENDIF.
      ENDIF.

      IF lv_done = abap_true.
        <l>-message = |Posted: STO { <l>-sto } item { <l>-sto_item }. Delivery address set.|.
        APPEND VALUE #( row_no = <l>-row_no kind = 'I' severity = 'S'
                        text = |Item { <l>-sto_item }: delivery address set - { lv_text } ({ lv_after })| ) TO gt_log.
      ELSE.
        IF lv_why IS INITIAL.
          " no message from SAP: say which step failed and why, so it can be followed up
          DATA(lv_cause) = ||.
          LOOP AT ls_mfailed-purorderitemdeliveryaddress INTO DATA(ls_fa).
            lv_cause = |{ lv_cause } address cause { ls_fa-%fail-cause }|.
          ENDLOOP.
          LOOP AT ls_mfailed-purchaseorderitem INTO DATA(ls_fi).
            lv_cause = |{ lv_cause } item cause { ls_fi-%fail-cause }|.
          ENDLOOP.
          LOOP AT ls_cfailed-purorderitemdeliveryaddress INTO DATA(ls_fc).
            lv_cause = |{ lv_cause } save address cause { ls_fc-%fail-cause }|.
          ENDLOOP.
          LOOP AT ls_mreported-%other INTO DATA(lo_o1).
            lv_cause = |{ lv_cause } { lo_o1->if_message~get_text( ) }|.
          ENDLOOP.
          LOOP AT ls_creported-%other INTO DATA(lo_o2).
            lv_cause = |{ lv_cause } { lo_o2->if_message~get_text( ) }|.
          ENDLOOP.
          lv_why = |SAP did not accept the address -{ lv_cause }. Before: { lv_before }|.
          CLEAR lv_cause.
        ENDIF.
        <l>-message = |Posted: STO { <l>-sto } item { <l>-sto_item }. Delivery address NOT set - change it in Manage Purchase Orders.|.
        APPEND VALUE #( row_no = <l>-row_no kind = 'I' severity = 'W'
                        text = |Item { <l>-sto_item }: STO created, delivery address not set ({ lv_why }). Change it in Manage Purchase Orders.| ) TO gt_log.
      ENDIF.
      CLEAR: lt_itm, ls_itm, lt_adr, ls_row, ls_keep, lv_shared, ls_mfailed, ls_mreported, ls_cfailed, ls_creported,
             lt_after, ls_after, lt_adr_after, lv_after.
    ENDLOOP.
  ENDMETHOD.

ENDCLASS.
