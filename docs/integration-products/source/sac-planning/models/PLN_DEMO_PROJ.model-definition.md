# PLN_DEMO_PROJ — bottom-up project plan (planning model)

Description: Planning demo – bottom-up project plan

Same dimensions as the hub **without** PLN_SRC (the source is set when the data is pushed):
Version, Date, PLN_GL, PLN_CC, PLN_WBS; measure AMOUNT (Decimal, SUM).

Planners work in **Draft** (private versions allowed). The push data action reads public Draft only.

Other bottom-up models (operations, staff establishment, contracts) follow the same pattern:
own model → own data action → own PLN_SRC member in the hub.
