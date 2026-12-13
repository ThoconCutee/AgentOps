---
name: analyze-user-story
description: Design an approved User Story and break it into Tasks for Gate 2 approval.
---

## Steps

- Require the User Story to be `APPROVED`.
- Explore impacted modules; identify API, data and error-handling changes.
- Design the solution. Add a sequence or state diagram only when it clarifies behavior.
- State decisions: choice, reason, alternatives, trade-offs, risks.
- Break into Tasks with dependencies and story-level test scenarios.
- Write `design.md` and `tasks.md` from [`user-story.md`](../../templates/user-story.md).
- Set state `WAITING_APPROVAL` and stop.
