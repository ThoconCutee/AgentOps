# Operating model

- Hierarchy: `Feature > User Story > Task`. No subtasks.
- Human provides the Feature. Agent analyzes, decomposes, plans and implements. Human approves at every gate.
- Agent never moves an item past an approval gate. Only an explicit human approval does.

## Approval gates

| Gate | Agent produces | Human approves | Unlocks |
|---|---|---|---|
| 1 Feature | Analysis, business rules, User Stories, acceptance criteria, dependencies | Feature analysis | User Story analysis |
| 2 User Story | Technical design, diagrams when needed, Task breakdown, test scenarios | Design and Task breakdown | Task planning |
| 3 Task | Implementation plan: approach, affected files, test strategy, risks | Implementation plan | Code changes |
| Final | Diff, test evidence, execution report | Task result | `COMPLETED` |

## State machine

- Applies to Feature, User Story and Task: `ANALYZING > WAITING_APPROVAL > APPROVED`.
- Task continues: `APPROVED > IMPLEMENTING > VERIFYING > WAITING_REVIEW > COMPLETED`.
- Rejection or requested changes: back to `ANALYZING` with feedback recorded.
- Failed review: `WAITING_REVIEW > IMPLEMENTING`.
- Schema: [`schemas/workflow-state.schema.json`](../schemas/workflow-state.schema.json).

## Artifacts

- Approved outputs are versioned files, not chat history:

```text
.agentops/features/<feature-id>/
├── analysis.md
├── state.json
└── user-stories/<story-id>/
    ├── design.md
    ├── tasks.md
    └── tasks/<task-id>/
        ├── plan.md
        └── report.md
```

- Every Task traces back to its User Story and Feature.
- If a requirement changes, list the affected User Stories and Tasks before editing.
- Templates: [`templates/`](../templates).

## Sprint tracker

- [`sprint/index.html`](../sprint/index.html) is a local, Azure DevOps-style board for User Stories and Tasks.
- Tickets are stored in browser `localStorage`; statuses are `New`, `In Process`, `In Review`, `Closed`.
- The tracker is for humans; `state.json` is the agent's source of truth for gates.

## Agent structure

- Start with one agent ([`agents/software-engineer.agent.md`](../agents/software-engineer.agent.md)) and phase skills in [`skills/`](../skills).
- Split into separate agents only for independent permissions, parallel work with no shared files, or an independent reviewer.

## Context policy

- Load only the Feature, Story and Task context relevant to the current step.
- Repository-specific rules live in the business repository, not here.
- Remove stale or conflicting instructions rather than adding exceptions.

## Quality

- Static checks, unit, integration and E2E tests as applicable, plus independent diff review.
- Never edit or delete tests only to make them pass.
- Verify results with real tool runs, not the agent's own claim.
- Metrics per Task: success, first-pass success, rework, human interventions, regressions, time, cost.
