---
name: analyze-feature
description: Analyze a Feature and decompose it into User Stories for Gate 1 approval.
---

## Steps

- Read the Feature input; explore the codebase for related behavior.
- List business rules, constraints, edge cases, dependencies and open questions.
- Propose User Stories with acceptance criteria and dependencies.
- Write `.agentops/features/<feature-id>/analysis.md` from [`feature.md`](../../templates/feature.md).
- Set state `WAITING_APPROVAL` and stop.
