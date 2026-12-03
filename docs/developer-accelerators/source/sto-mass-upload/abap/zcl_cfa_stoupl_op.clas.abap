CLASS zcl_cfa_stoupl_op DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES if_bgmc_op_single_tx_uncontr.
    METHODS constructor
      IMPORTING iv_run_uuid TYPE sysuuid_x16
                iv_mode     TYPE zcl_cfa_stoupl_engine=>ty_mode
                iv_chunk    TYPE i
                iv_chunks   TYPE i.
  PRIVATE SECTION.
    DATA mv_run_uuid TYPE sysuuid_x16.
    DATA mv_mode     TYPE zcl_cfa_stoupl_engine=>ty_mode.
    DATA mv_chunk    TYPE i.
    DATA mv_chunks   TYPE i.
ENDCLASS.



CLASS zcl_cfa_stoupl_op IMPLEMENTATION.

  METHOD constructor.
    mv_run_uuid = iv_run_uuid.
    mv_mode     = iv_mode.
    mv_chunk    = iv_chunk.
    mv_chunks   = iv_chunks.
  ENDMETHOD.

  METHOD if_bgmc_op_single_tx_uncontr~execute.
    NEW zcl_cfa_stoupl_engine( )->process( iv_run_uuid = mv_run_uuid
                                           iv_mode     = mv_mode
                                           iv_chunk    = mv_chunk
                                           iv_chunks   = mv_chunks ).
  ENDMETHOD.

ENDCLASS.
