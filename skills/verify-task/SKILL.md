---
name: verify-task
description: Prove a Task meets its acceptance criteria with real tool runs and write the execution report.
---

## Steps

- Run static checks and applicable unit, integration, E2E and regression tests.
- Fix implementation failures; never weaken or delete tests to pass.
- Confirm no unrelated changes or new dependencies.
- Write `report.md` from [`execution-report.md`](../../templates/execution-report.md).
- Run `independent-review`, then set state `WAITING_REVIEW` and stop.
