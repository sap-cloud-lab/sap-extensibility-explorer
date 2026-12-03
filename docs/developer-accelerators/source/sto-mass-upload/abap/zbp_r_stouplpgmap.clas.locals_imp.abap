CLASS lhc_pgmap DEFINITION INHERITING FROM cl_abap_behavior_handler.
  PRIVATE SECTION.
    TYPES: BEGIN OF ty_def,
             plant TYPE c LENGTH 4,
             pg    TYPE c LENGTH 3,
             pname TYPE c LENGTH 60,
             gname TYPE c LENGTH 60,
           END OF ty_def,
           tt_def TYPE STANDARD TABLE OF ty_def WITH EMPTY KEY.
    METHODS get_global_authorizations FOR GLOBAL AUTHORIZATION
      IMPORTING REQUEST requested_authorizations FOR PGMap RESULT result.
    METHODS loadDefaults FOR MODIFY
      IMPORTING keys FOR ACTION PGMap~loadDefaults.
    METHODS checkUnique FOR VALIDATE ON SAVE
      IMPORTING keys FOR PGMap~checkUnique.
    METHODS normalise FOR DETERMINE ON MODIFY
      IMPORTING keys FOR PGMap~normalise.
ENDCLASS.


CLASS lhc_pgmap IMPLEMENTATION.

  METHOD get_global_authorizations.
    result = VALUE #( %create = if_abap_behv=>auth-allowed
                      %update = if_abap_behv=>auth-allowed
                      %delete = if_abap_behv=>auth-allowed
                      %action-Edit = if_abap_behv=>auth-allowed ).
  ENDMETHOD.


  METHOD loadDefaults.
    " Plant to purchasing group list example values - replace with the customer's plants and purchasing groups
    DATA(lt_def) = VALUE tt_def(
      ( plant = '2000' pg = '704' pname = 'Plant 2000' gname = 'Group 704' )
      ( plant = '2000' pg = '705' pname = 'Plant 2000' gname = 'Group 705' )
      ( plant = '2005' pg = '002' pname = 'Plant 2005' gname = 'Group 002' )
      ( plant = '2010' pg = '004' pname = 'Plant 2010' gname = 'Group 004' )
      ( plant = '2015' pg = '005' pname = 'Plant 2015' gname = 'Group 005' )
      ( plant = '2020' pg = '006' pname = 'Plant 2020' gname = 'Group 006' )
      ( plant = '2025' pg = '007' pname = 'Plant 2025' gname = 'Group 007' )
      ( plant = '2030' pg = '008' pname = 'Plant 2030' gname = 'Group 008' )
      ( plant = '2035' pg = '009' pname = 'Plant 2035' gname = 'Group 009' )
      ( plant = '2040' pg = '010' pname = 'Plant 2040' gname = 'Group 010' )
      ( plant = '2041' pg = '027' pname = 'Plant 2041' gname = 'Group 027' )
      ( plant = '2045' pg = '011' pname = 'Plant 2045' gname = 'Group 011' )
      ( plant = '2050' pg = '012' pname = 'Plant 2050' gname = 'Group 012' )
      ( plant = '2055' pg = '013' pname = 'Plant 2055' gname = 'Group 013' )
      ( plant = '2060' pg = '014' pname = 'Plant 2060' gname = 'Group 014' )
      ( plant = '2065' pg = '015' pname = 'Plant 2065' gname = 'Group 015' )
      ( plant = '2070' pg = '016' pname = 'Plant 2070' gname = 'Group 016' )
      ( plant = '2075' pg = '017' pname = 'Plant 2075' gname = 'Group 017' )
      ( plant = '2080' pg = '018' pname = 'Plant 2080' gname = 'Group 018' )
      ( plant = '2081' pg = '018' pname = 'Plant 2081' gname = 'Group 018' )
      ( plant = '2085' pg = '020' pname = 'Plant 2085' gname = 'Group 020' )
      ( plant = '2090' pg = '022' pname = 'Plant 2090' gname = 'Group 022' )
      ( plant = '2095' pg = '023' pname = 'Plant 2095' gname = 'Group 023' )
      ( plant = '2100' pg = '024' pname = 'Plant 2100' gname = 'Group 024' )
      ( plant = '2105' pg = '701' pname = 'Plant 2105' gname = 'Group 701' )
      ( plant = '2110' pg = '101' pname = 'Plant 2110' gname = 'Group 101' )
      ( plant = '2115' pg = '102' pname = 'Plant 2115' gname = 'Group 102' )
      ( plant = '2120' pg = '103' pname = 'Plant 2120' gname = 'Group 103' )
      ( plant = '2125' pg = '104' pname = 'Plant 2125' gname = 'Group 104' )
      ( plant = '2130' pg = '105' pname = 'Plant 2130' gname = 'Group 105' )
      ( plant = '2135' pg = '106' pname = 'Plant 2135' gname = 'Group 106' )
      ( plant = '2140' pg = '107' pname = 'Plant 2140' gname = 'Group 107' )
      ( plant = '2145' pg = '108' pname = 'Plant 2145' gname = 'Group 108' )
      ( plant = '2150' pg = '109' pname = 'Plant 2150' gname = 'Group 109' )
      ( plant = '2155' pg = '110' pname = 'Plant 2155' gname = 'Group 110' )
      ( plant = '2160' pg = '111' pname = 'Plant 2160' gname = 'Group 111' )
      ( plant = '2165' pg = '112' pname = 'Plant 2165' gname = 'Group 112' )
      ( plant = '2170' pg = '113' pname = 'Plant 2170' gname = 'Group 113' )
      ( plant = '2200' pg = '203' pname = 'Plant 2200' gname = 'Group 203' )
      ( plant = '2210' pg = '501' pname = 'Plant 2210' gname = 'Group 501' )
      ( plant = '2210' pg = '503' pname = 'Plant 2210' gname = 'Group 503' )
      ( plant = '2900' pg = '201' pname = 'Plant 2900' gname = 'Group 201' )
      ( plant = '2900' pg = '204' pname = 'Plant 2900' gname = 'Group 204' )
      ( plant = '2900' pg = '208' pname = 'Plant 2900' gname = 'Group 208' )
      ( plant = '2900' pg = '210' pname = 'Plant 2900' gname = 'Group 210' )
      ( plant = '2900' pg = '301' pname = 'Plant 2900' gname = 'Group 301' )
      ( plant = '2900' pg = '302' pname = 'Plant 2900' gname = 'Group 302' )
      ( plant = '2900' pg = '303' pname = 'Plant 2900' gname = 'Group 303' )
      ( plant = '2900' pg = '304' pname = 'Plant 2900' gname = 'Group 304' )
      ( plant = '2900' pg = '305' pname = 'Plant 2900' gname = 'Group 305' )
      ( plant = '2900' pg = '401' pname = 'Plant 2900' gname = 'Group 401' )
      ( plant = '2900' pg = '402' pname = 'Plant 2900' gname = 'Group 402' )
      ( plant = '2900' pg = '403' pname = 'Plant 2900' gname = 'Group 403' )
      ( plant = '2900' pg = '404' pname = 'Plant 2900' gname = 'Group 404' )
      ( plant = '2900' pg = '502' pname = 'Plant 2900' gname = 'Group 502' )
      ( plant = '2900' pg = '601' pname = 'Plant 2900' gname = 'Group 601' )
      ( plant = '2900' pg = '602' pname = 'Plant 2900' gname = 'Group 602' )
      ( plant = '2900' pg = '702' pname = 'Plant 2900' gname = 'Group 702' )
      ( plant = '2900' pg = '703' pname = 'Plant 2900' gname = 'Group 703' )
      ( plant = '2900' pg = '706' pname = 'Plant 2900' gname = 'Group 706' )
      ( plant = '2900' pg = '707' pname = 'Plant 2900' gname = 'Group 707' )
      ( plant = '2900' pg = '708' pname = 'Plant 2900' gname = 'Group 708' )
      ( plant = '2900' pg = '801' pname = 'Plant 2900' gname = 'Group 801' ) ).
    " the full list is read to skip the defaults that already exist
    SELECT plant, purch_group FROM zstoupl_pgm INTO TABLE @DATA(lt_have). "#EC CI_NOWHERE
    DELETE lt_def WHERE plant IS INITIAL.
    LOOP AT lt_have INTO DATA(ls_have).
      DELETE lt_def WHERE plant = ls_have-plant AND pg = ls_have-purch_group.
    ENDLOOP.
    IF lt_def IS INITIAL.
      RETURN.
    ENDIF.
    MODIFY ENTITIES OF zr_stouplpgmap IN LOCAL MODE
      ENTITY PGMap CREATE FIELDS ( Plant PurchasingGroup PlantName PurchasingGroupName IsDefault )
      WITH VALUE #( FOR d IN lt_def INDEX INTO i
                    ( %cid                = |D{ i }|
                      %is_draft           = if_abap_behv=>mk-off
                      Plant               = d-plant
                      PurchasingGroup     = d-pg
                      PlantName           = d-pname
                      PurchasingGroupName = d-gname
                      IsDefault           = abap_false ) ).
  ENDMETHOD.


  METHOD checkUnique.
    READ ENTITIES OF zr_stouplpgmap IN LOCAL MODE
      ENTITY PGMap FIELDS ( Plant PurchasingGroup )
      WITH CORRESPONDING #( keys )
      RESULT DATA(lt_maps).
    LOOP AT lt_maps INTO DATA(ls_map).
      SELECT SINGLE @abap_true FROM zstoupl_pgm
        WHERE plant = @ls_map-Plant AND purch_group = @ls_map-PurchasingGroup AND map_uuid <> @ls_map-MapUuid
        INTO @DATA(lv_dup).
      IF lv_dup = abap_true.
        APPEND VALUE #( %tky = ls_map-%tky ) TO failed-pgmap.
        APPEND VALUE #( %tky = ls_map-%tky
                        %element-PurchasingGroup = if_abap_behv=>mk-on
                        %msg = new_message_with_text( severity = if_abap_behv_message=>severity-error
                                                      text     = |Plant { ls_map-Plant } already has purchasing group { ls_map-PurchasingGroup }.| ) ) TO reported-pgmap.
      ENDIF.
      CLEAR lv_dup.
    ENDLOOP.
  ENDMETHOD.


  METHOD normalise.
    READ ENTITIES OF zr_stouplpgmap IN LOCAL MODE
      ENTITY PGMap FIELDS ( Plant PurchasingGroup )
      WITH CORRESPONDING #( keys )
      RESULT DATA(lt_maps).
    LOOP AT lt_maps INTO DATA(ls_map).
      DATA(lv_pg) = zcl_stoupl_xlsx=>alpha_in( iv_value = ls_map-PurchasingGroup iv_length = 3 ).
      DATA(lv_plant) = to_upper( condense( ls_map-Plant ) ).
      IF lv_pg <> ls_map-PurchasingGroup OR lv_plant <> ls_map-Plant.
        MODIFY ENTITIES OF zr_stouplpgmap IN LOCAL MODE
          ENTITY PGMap UPDATE FIELDS ( Plant PurchasingGroup )
          WITH VALUE #( ( %tky = ls_map-%tky Plant = lv_plant PurchasingGroup = lv_pg ) ).
      ENDIF.
    ENDLOOP.
  ENDMETHOD.

ENDCLASS.
