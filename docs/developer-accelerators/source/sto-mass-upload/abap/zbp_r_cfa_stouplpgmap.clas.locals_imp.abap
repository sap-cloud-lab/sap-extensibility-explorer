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
    " Plant to purchasing group list from the production STO upload template (sheet 'Purchasing Group maping')
    DATA(lt_def) = VALUE tt_def(
      ( plant = '2000' pg = '704' pname = 'State Logistics Center' gname = 'SLC' )
      ( plant = '2000' pg = '705' pname = 'State Logistics Center' gname = 'PPCSE' )
      ( plant = '2005' pg = '002' pname = 'District 2 (Bendigo)' gname = 'D02 Bendigo' )
      ( plant = '2010' pg = '004' pname = 'District 4 (Casterton)' gname = 'D04 (Casterton)' )
      ( plant = '2015' pg = '005' pname = 'District 5 (Hamilton)' gname = 'D05 (Hamilton)' )
      ( plant = '2020' pg = '006' pname = 'District 6 (Colac)' gname = 'D06 (Colac)' )
      ( plant = '2025' pg = '007' pname = 'District 7 (Geelong)' gname = 'D07 (Geelong)' )
      ( plant = '2030' pg = '008' pname = 'District 8 (Dandenong)' gname = 'D08 (Dandenong)' )
      ( plant = '2035' pg = '009' pname = 'District 9 (Warragul)' gname = 'D09 (Warragul)' )
      ( plant = '2040' pg = '010' pname = 'District 10 (Sale)' gname = 'D10 (Sale)' )
      ( plant = '2041' pg = '027' pname = 'District 27 (Morwell)' gname = 'D27 (Morwell)' )
      ( plant = '2045' pg = '011' pname = 'District 11 (Bairnsdale)' gname = 'D11 (Bairnsdale)' )
      ( plant = '2050' pg = '012' pname = 'District 12 (Seymour)' gname = 'D12 (Seymour)' )
      ( plant = '2055' pg = '013' pname = 'District 13 (Chirnside Park)' gname = 'D13 Chirnside Park' )
      ( plant = '2060' pg = '014' pname = 'District 14 (Melton)' gname = 'D14 (Melton)' )
      ( plant = '2065' pg = '015' pname = 'District 15 (Ballarat)' gname = 'D15 (Ballarat)' )
      ( plant = '2070' pg = '016' pname = 'District 16 (Ararat)' gname = 'D16 (Ararat)' )
      ( plant = '2075' pg = '017' pname = 'District 17 (Horsham)' gname = 'D17 (Horsham)' )
      ( plant = '2080' pg = '018' pname = 'District 18 (Swan Hill)' gname = 'D18 (Swan Hill)' )
      ( plant = '2081' pg = '018' pname = 'Mildura SDC' gname = 'D18 (Swan Hill)' )
      ( plant = '2085' pg = '020' pname = 'District 20 (Kerang)' gname = 'D20 (Kerang)' )
      ( plant = '2090' pg = '022' pname = 'District 22 (Shepparton)' gname = 'D22 (Shepparton)' )
      ( plant = '2095' pg = '023' pname = 'District 23 (Wangaratta)' gname = 'D23 (Wangaratta)' )
      ( plant = '2100' pg = '024' pname = 'District 24 (Wodonga)' gname = 'D24 (Wodonga)' )
      ( plant = '2105' pg = '701' pname = 'State PPE&C Management Ctr' gname = 'State PPE&C MgtCnt' )
      ( plant = '2110' pg = '101' pname = 'DMO BAIRNSDALE' gname = 'DMO Bairnsdale' )
      ( plant = '2115' pg = '102' pname = 'DMO BALLARAT' gname = 'DMO Ballarat' )
      ( plant = '2120' pg = '103' pname = 'DMO MT EVELYN' gname = 'DMO Mt Evelyn' )
      ( plant = '2125' pg = '104' pname = 'DMO CRANBOURNE' gname = 'DMO Cranbourne' )
      ( plant = '2130' pg = '105' pname = 'DMO GEELONG' gname = 'DMO Geelong' )
      ( plant = '2135' pg = '106' pname = 'DMO HORSHAM' gname = 'DMO Horsham' )
      ( plant = '2140' pg = '107' pname = 'DMO KANGAROO FLAT' gname = 'DMO Kangaroo Flat' )
      ( plant = '2145' pg = '108' pname = 'DMO MOE' gname = 'DMO Moe' )
      ( plant = '2150' pg = '109' pname = 'DMO SEYMOUR' gname = 'DMO Seymour' )
      ( plant = '2155' pg = '110' pname = 'DMO SHEPPARTON' gname = 'DMO Shepparton' )
      ( plant = '2160' pg = '111' pname = 'DMO SWAN HILL' gname = 'DMO Swan Hill' )
      ( plant = '2165' pg = '112' pname = 'DMO WANGARATTA' gname = 'DMO Wangaratta' )
      ( plant = '2170' pg = '113' pname = 'DMO WARRNAMBOOL' gname = 'DMO Warrnambool' )
      ( plant = '2200' pg = '203' pname = 'VEMTC' gname = 'VEMTC' )
      ( plant = '2210' pg = '501' pname = 'ICT Services' gname = 'Info Tech' )
      ( plant = '2210' pg = '503' pname = 'ICT Services' gname = 'IT Infrastructure' )
      ( plant = '2900' pg = '201' pname = 'OTHER SITES' gname = 'ODT' )
      ( plant = '2900' pg = '204' pname = 'OTHER SITES' gname = 'ORC' )
      ( plant = '2900' pg = '208' pname = 'OTHER SITES' gname = 'OPC' )
      ( plant = '2900' pg = '210' pname = 'OTHER SITES' gname = 'FRRCP' )
      ( plant = '2900' pg = '301' pname = 'OTHER SITES' gname = 'Finance' )
      ( plant = '2900' pg = '302' pname = 'OTHER SITES' gname = 'Procurement' )
      ( plant = '2900' pg = '303' pname = 'OTHER SITES' gname = 'Comms & Stakehldr' )
      ( plant = '2900' pg = '304' pname = 'OTHER SITES' gname = 'Strtgic Svcs - GGM' )
      ( plant = '2900' pg = '305' pname = 'OTHER SITES' gname = 'Stra Prform & Inv' )
      ( plant = '2900' pg = '401' pname = 'OTHER SITES' gname = 'GL&R Svcs' )
      ( plant = '2900' pg = '402' pname = 'OTHER SITES' gname = 'CFA Board' )
      ( plant = '2900' pg = '403' pname = 'OTHER SITES' gname = 'Legal Services' )
      ( plant = '2900' pg = '404' pname = 'OTHER SITES' gname = 'Bsness Spprt Srvcs' )
      ( plant = '2900' pg = '502' pname = 'OTHER SITES' gname = 'Comms Ops' )
      ( plant = '2900' pg = '601' pname = 'OTHER SITES' gname = 'HS&W' )
      ( plant = '2900' pg = '602' pname = 'OTHER SITES' gname = 'People & Culture' )
      ( plant = '2900' pg = '702' pname = 'OTHER SITES' gname = 'Fleet Ops' )
      ( plant = '2900' pg = '703' pname = 'OTHER SITES' gname = 'Engineering' )
      ( plant = '2900' pg = '706' pname = 'OTHER SITES' gname = 'Land & Building' )
      ( plant = '2900' pg = '707' pname = 'OTHER SITES' gname = 'Environmental Svcs' )
      ( plant = '2900' pg = '708' pname = 'OTHER SITES' gname = 'Asset Management' )
      ( plant = '2900' pg = '801' pname = 'OTHER SITES' gname = 'Exec Spprt & Svcs' ) ).
    " the full list is read to skip the defaults that already exist
    SELECT plant, purch_group FROM zcfa_stoupl_pgm INTO TABLE @DATA(lt_have). "#EC CI_NOWHERE
    DELETE lt_def WHERE plant IS INITIAL.
    LOOP AT lt_have INTO DATA(ls_have).
      DELETE lt_def WHERE plant = ls_have-plant AND pg = ls_have-purch_group.
    ENDLOOP.
    IF lt_def IS INITIAL.
      RETURN.
    ENDIF.
    MODIFY ENTITIES OF zr_cfa_stouplpgmap IN LOCAL MODE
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
    READ ENTITIES OF zr_cfa_stouplpgmap IN LOCAL MODE
      ENTITY PGMap FIELDS ( Plant PurchasingGroup )
      WITH CORRESPONDING #( keys )
      RESULT DATA(lt_maps).
    LOOP AT lt_maps INTO DATA(ls_map).
      SELECT SINGLE @abap_true FROM zcfa_stoupl_pgm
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
    READ ENTITIES OF zr_cfa_stouplpgmap IN LOCAL MODE
      ENTITY PGMap FIELDS ( Plant PurchasingGroup )
      WITH CORRESPONDING #( keys )
      RESULT DATA(lt_maps).
    LOOP AT lt_maps INTO DATA(ls_map).
      DATA(lv_pg) = zcl_cfa_stoupl_xlsx=>alpha_in( iv_value = ls_map-PurchasingGroup iv_length = 3 ).
      DATA(lv_plant) = to_upper( condense( ls_map-Plant ) ).
      IF lv_pg <> ls_map-PurchasingGroup OR lv_plant <> ls_map-Plant.
        MODIFY ENTITIES OF zr_cfa_stouplpgmap IN LOCAL MODE
          ENTITY PGMap UPDATE FIELDS ( Plant PurchasingGroup )
          WITH VALUE #( ( %tky = ls_map-%tky Plant = lv_plant PurchasingGroup = lv_pg ) ).
      ENDIF.
    ENDLOOP.
  ENDMETHOD.

ENDCLASS.
