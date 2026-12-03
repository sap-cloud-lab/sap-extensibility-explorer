CLASS zcl_cfa_stoupl_xlsx DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    TYPES: BEGIN OF ty_line,
             row_no      TYPE i,
             seq_no      TYPE i,
             order_type  TYPE c LENGTH 20,
             product     TYPE c LENGTH 40,
             plant       TYPE c LENGTH 4,
             purch_group TYPE c LENGTH 3,
             po_qty      TYPE p LENGTH 7 DECIMALS 3,
             gi_qty      TYPE p LENGTH 7 DECIMALS 3,
             cost_center TYPE c LENGTH 10,
             wbs_element TYPE c LENGTH 24,
             item_text   TYPE c LENGTH 255,
             gl_account  TYPE c LENGTH 10,
             dlv_name1    TYPE c LENGTH 40,
             dlv_name2    TYPE c LENGTH 40,
             dlv_street   TYPE c LENGTH 60,
             dlv_house_no TYPE c LENGTH 10,
             dlv_city     TYPE c LENGTH 40,
             dlv_postcode TYPE c LENGTH 10,
             dlv_region   TYPE c LENGTH 3,
             dlv_country  TYPE c LENGTH 3,
           END OF ty_line,
           tt_line TYPE STANDARD TABLE OF ty_line WITH EMPTY KEY.

    "! Reads the standard IH&S STO upload template (first sheet, header row starting with 'Sequence')
    CLASS-METHODS parse
      IMPORTING iv_content TYPE xstring
      EXPORTING et_lines   TYPE tt_line
                ev_error   TYPE string.

    CLASS-METHODS normalise_order_type IMPORTING iv_value TYPE clike RETURNING VALUE(rv_value) TYPE string.
    CLASS-METHODS alpha_in IMPORTING iv_value TYPE clike iv_length TYPE i RETURNING VALUE(rv_value) TYPE string.

  PRIVATE SECTION.
    TYPES: BEGIN OF ty_raw,
             a TYPE string, b TYPE string, c TYPE string, d TYPE string, e TYPE string, f TYPE string,
             g TYPE string, h TYPE string, i TYPE string, j TYPE string, k TYPE string,
             l TYPE string, m TYPE string, n TYPE string, o TYPE string, p TYPE string,
             q TYPE string, r TYPE string, s TYPE string,
           END OF ty_raw.
    CLASS-METHODS cell IMPORTING io_ws TYPE REF TO if_xco_xlsx_ra_worksheet iv_col TYPE clike iv_row TYPE i
                       RETURNING VALUE(rv_value) TYPE string.
    CLASS-METHODS to_int IMPORTING iv_value TYPE string RETURNING VALUE(rv_value) TYPE i.
    CLASS-METHODS to_qty IMPORTING iv_value TYPE string RETURNING VALUE(rv_value) TYPE ty_line-po_qty.
ENDCLASS.



CLASS zcl_cfa_stoupl_xlsx IMPLEMENTATION.

  METHOD parse.
    " Reads cell by cell so that row numbers always match the Excel row the user sees,
    " even when the file has empty rows above or between the data.
    CONSTANTS: c_max_header_row TYPE i VALUE 100,
               c_max_row        TYPE i VALUE 1100,
               c_stop_after     TYPE i VALUE 30.
    CLEAR: et_lines, ev_error.

    IF iv_content IS INITIAL.
      ev_error = 'The file is empty.'.
      RETURN.
    ENDIF.

    DATA lo_ws TYPE REF TO if_xco_xlsx_ra_worksheet.
    TRY.
        lo_ws = xco_cp_xlsx=>document->for_file_content( iv_content
          )->read_access( )->get_workbook( )->worksheet->at_position( 1 ).
      CATCH cx_root INTO DATA(lx_root).
        ev_error = |The file could not be read as an Excel workbook (.xlsx): { lx_root->get_text( ) }|.
        RETURN.
    ENDTRY.

    " Find the header row by its labels, like the current app does
    DATA(lv_header) = 0.
    DATA(lv_r) = 1.
    TRY.
        WHILE lv_r <= c_max_header_row.
          IF to_upper( condense( cell( io_ws = lo_ws iv_col = 'A' iv_row = lv_r ) ) ) = 'SEQUENCE'
             AND to_upper( condense( cell( io_ws = lo_ws iv_col = 'B' iv_row = lv_r ) ) ) CS 'ORDER'.
            lv_header = lv_r.
            EXIT.
          ENDIF.
          lv_r += 1.
        ENDWHILE.
      CATCH cx_root INTO lx_root.
        ev_error = |The file could not be read as an Excel workbook (.xlsx): { lx_root->get_text( ) }|.
        RETURN.
    ENDTRY.
    IF lv_header = 0.
      ev_error = 'Header row not found. Use the standard STO upload template: the first sheet needs a row starting "Sequence", "Order Type", "Product Number". Save the file from Excel as .xlsx.'.
      RETURN.
    ENDIF.

    DATA ls_raw TYPE ty_raw.
    DATA(lv_empty_run) = 0.
    lv_r = lv_header + 1.
    TRY.
        WHILE lv_r <= c_max_row AND lv_empty_run < c_stop_after.
          ls_raw = VALUE #( a = cell( io_ws = lo_ws iv_col = 'A' iv_row = lv_r )
                            b = cell( io_ws = lo_ws iv_col = 'B' iv_row = lv_r )
                            c = cell( io_ws = lo_ws iv_col = 'C' iv_row = lv_r )
                            d = cell( io_ws = lo_ws iv_col = 'D' iv_row = lv_r )
                            e = cell( io_ws = lo_ws iv_col = 'E' iv_row = lv_r )
                            f = cell( io_ws = lo_ws iv_col = 'F' iv_row = lv_r )
                            g = cell( io_ws = lo_ws iv_col = 'G' iv_row = lv_r )
                            h = cell( io_ws = lo_ws iv_col = 'H' iv_row = lv_r )
                            i = cell( io_ws = lo_ws iv_col = 'I' iv_row = lv_r )
                            j = cell( io_ws = lo_ws iv_col = 'J' iv_row = lv_r )
                            k = cell( io_ws = lo_ws iv_col = 'K' iv_row = lv_r )
                            " Optional delivery address (L-S); blank = plant address
                            l = cell( io_ws = lo_ws iv_col = 'L' iv_row = lv_r )
                            m = cell( io_ws = lo_ws iv_col = 'M' iv_row = lv_r )
                            n = cell( io_ws = lo_ws iv_col = 'N' iv_row = lv_r )
                            o = cell( io_ws = lo_ws iv_col = 'O' iv_row = lv_r )
                            p = cell( io_ws = lo_ws iv_col = 'P' iv_row = lv_r )
                            q = cell( io_ws = lo_ws iv_col = 'Q' iv_row = lv_r )
                            r = cell( io_ws = lo_ws iv_col = 'R' iv_row = lv_r )
                            s = cell( io_ws = lo_ws iv_col = 'S' iv_row = lv_r ) ).
          DATA(lv_all) = condense( ls_raw-a && ls_raw-b && ls_raw-c && ls_raw-d && ls_raw-e && ls_raw-f
                                   && ls_raw-g && ls_raw-h && ls_raw-i && ls_raw-j && ls_raw-k
                                   && ls_raw-l && ls_raw-m && ls_raw-n && ls_raw-o && ls_raw-p
                                   && ls_raw-q && ls_raw-r && ls_raw-s ).
          IF lv_all IS INITIAL.
            lv_empty_run += 1.
          ELSE.
            lv_empty_run = 0.
            APPEND VALUE #( row_no      = lv_r
                            seq_no      = to_int( ls_raw-a )
                            order_type  = normalise_order_type( ls_raw-b )
                            product     = to_upper( condense( ls_raw-c ) )
                            plant       = condense( ls_raw-d )
                            purch_group = alpha_in( iv_value = condense( ls_raw-e ) iv_length = 3 )
                            po_qty      = to_qty( ls_raw-f )
                            gi_qty      = to_qty( ls_raw-g )
                            cost_center = alpha_in( iv_value = to_upper( condense( ls_raw-h ) ) iv_length = 10 )
                            wbs_element = to_upper( condense( ls_raw-i ) )
                            item_text   = ls_raw-j
                            gl_account  = alpha_in( iv_value = condense( ls_raw-k ) iv_length = 10 )
                            dlv_name1    = condense( ls_raw-l )
                            dlv_name2    = condense( ls_raw-m )
                            dlv_street   = condense( ls_raw-n )
                            dlv_house_no = condense( ls_raw-o )
                            dlv_city     = to_upper( condense( ls_raw-p ) )
                            dlv_postcode = condense( ls_raw-q )
                            dlv_region   = to_upper( condense( ls_raw-r ) )
                            dlv_country  = to_upper( condense( ls_raw-s ) ) ) TO et_lines.
          ENDIF.
          lv_r += 1.
        ENDWHILE.
      CATCH cx_root INTO lx_root.
        ev_error = |Row { lv_r } could not be read: { lx_root->get_text( ) }|.
        RETURN.
    ENDTRY.

    IF et_lines IS INITIAL.
      ev_error = 'The file has the template header but no data rows.'.
    ENDIF.
  ENDMETHOD.


  METHOD cell.
    DATA(lo_cur) = io_ws->cursor( io_column = xco_cp_xlsx=>coordinate->for_alphabetic_value( iv_col )
                                  io_row    = xco_cp_xlsx=>coordinate->for_numeric_value( iv_row ) ).
    " A cell can exist (formatting only) without a value - treat it as empty
    TRY.
        IF lo_cur->has_cell( ) = abap_true.
          lo_cur->get_cell( )->get_value( )->set_transformation( xco_cp_xlsx_read_access=>value_transformation->string_value
            )->write_to( REF #( rv_value ) ).
        ENDIF.
      CATCH cx_root.
        CLEAR rv_value.
    ENDTRY.
  ENDMETHOD.


  METHOD normalise_order_type.
    DATA(lv) = to_upper( condense( iv_value ) ).
    IF lv CP 'INV*'.
      rv_value = 'Inventory'.
    ELSEIF lv CP 'CON*'.
      rv_value = 'Consumables'.
    ELSE.
      rv_value = condense( iv_value ).
    ENDIF.
  ENDMETHOD.


  METHOD alpha_in.
    DATA(lv) = condense( iv_value ).
    IF lv CP '*.0'.
      lv = substring_before( val = lv sub = '.' ).
    ENDIF.
    IF lv IS NOT INITIAL AND matches( val = lv pcre = '^\d+$' ) AND strlen( lv ) < iv_length.
      rv_value = repeat( val = '0' occ = iv_length - strlen( lv ) ) && lv.
    ELSE.
      rv_value = lv.
    ENDIF.
  ENDMETHOD.


  METHOD to_int.
    DATA(lv) = condense( iv_value ).
    IF lv CP '*.0'.
      lv = substring_before( val = lv sub = '.' ).
    ENDIF.
    IF lv IS NOT INITIAL AND matches( val = lv pcre = '^\d{1,9}$' ).
      rv_value = CONV i( lv ).
    ELSE.
      rv_value = 0.
    ENDIF.
  ENDMETHOD.


  METHOD to_qty.
    DATA(lv) = condense( replace( val = iv_value sub = ',' with = '' occ = 0 ) ).
    IF lv IS INITIAL.
      RETURN.
    ENDIF.
    TRY.
        rv_value = CONV decfloat34( lv ).
      CATCH cx_root.
        rv_value = 0.
    ENDTRY.
  ENDMETHOD.

ENDCLASS.
