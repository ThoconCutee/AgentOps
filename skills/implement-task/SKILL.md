---
name: implement-task
description: Implement a Task whose plan is approved, then hand off to verification.
---

## Steps

- Require the Task state to be `APPROVED`; set `IMPLEMENTING`.
- Implement exactly the approved plan and follow repository conventions.
- Add or update tests for the acceptance criteria.
- If the plan is infeasible, stop and report; do not redesign silently.
- Set state `VERIFYING` and run `verify-task`.
