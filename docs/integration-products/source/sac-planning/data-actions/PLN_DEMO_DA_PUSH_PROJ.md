# PLN_DEMO_DA_PUSH_PROJ — push the project plan into the hub

Default model: PLN_DEMO_HUB. Target version parameter: Draft.

## Step 1 — Advanced Formulas "Clear own scope (PROJ)"

```
CONFIG.TIME_HIERARCHY = CALENDARYEAR
CONFIG.GENERATE_UNBOOKED_DATA = OFF

MEMBERSET [d/Measures] = "AMOUNT"
MEMBERSET [d/Date] = "202607" TO "202706"
MEMBERSET [d/PLN_SRC] = "PROJ"

DELETE()
```

## Step 2 — Cross-Model Copy "Copy project plan into hub as PROJ"

| Setting | Value |
|---|---|
| Source model | PLN_DEMO_PROJ |
| Source filter | Version = public.Draft |
| Target model | PLN_DEMO_HUB (version from the target-version parameter) |
| Measures | AMOUNT → AMOUNT |
| Date, PLN_GL, PLN_CC, PLN_WBS | mapped one to one (automatic) |
| PLN_SRC (target only) | Default value **PROJ** |

## Why two steps

A cross-model copy on its own overwrites only the cells it writes; a WBS line the project
team removed would stay in the hub for ever. Step 1 deletes everything the action owns
(PLN_SRC = PROJ) first, and **only** that — operating, staff and top-down lines in the hub are
never touched. This is the fix for the most common hub defect: a push script that clears the
whole version or a whole account and wipes another team's plan.
