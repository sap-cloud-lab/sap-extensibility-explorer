# PLN_DEMO_STORY — planning cockpit (canvas story)

One page. Three **Data Action Starters** across the top, one input-enabled table below.

| Widget | Settings |
|---|---|
| DataActionStarter_1 "1 Spread envelope to Draft" | PLN_DEMO_DA_SPREAD, target version fixed = Draft, publish after run: *Publish and fail if there are warnings* |
| DataActionStarter_2 "2 Push project plan into hub" | PLN_DEMO_DA_PUSH_PROJ, target version fixed = Draft, same publish option |
| DataActionStarter_3 "3 Approve - Draft to Approved" | PLN_DEMO_DA_APPROVE, target version fixed = Approved, same publish option; restrict to the approver role |
| Table_1 | Model PLN_DEMO_HUB; rows PLN_SRC, PLN_GL, PLN_CC, PLN_WBS; columns Measures × Version; no Version filter |

Planners type into Draft cells, then **Publish Data**. In production split the page: a planner
page (Draft only, input enabled) and an approver page (Envelope vs Draft vs Approved, variance
column, starter 3).

Calendar alternative: a **Data Action Task** in the SAC calendar can run the same actions on a
schedule (e.g. push all bottom-up models at 06:00 and 13:00). The calendar task fails if the
data action has an unsaved model change — open and save the data action after any model change.
