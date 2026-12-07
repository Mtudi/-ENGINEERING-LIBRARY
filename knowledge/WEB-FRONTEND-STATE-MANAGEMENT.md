# Frontend State Management

**Status:** PARTIALLY VERIFIED  
**Role:** CORE design discipline for interactive applications.

## Classify state before selecting a library

- **Local UI state:** open menu, active tab, modal visibility, current input.
- **URL state:** route, search query, filters, pagination, selected resource.
- **Server state:** fetched records, loading/error status, cache freshness, mutations.
- **Persistent client state:** user preferences or local drafts that must survive reload.
- **Derived state:** values computed from other state; do not store separately unless measurement proves a need.

## State design rules
1. Keep the smallest source of truth.
2. Avoid duplicated or contradictory values.
3. Derive values during render/computation when practical.
4. Group values that always change together.
5. Keep state close to the components/features that own it.
6. Lift state only when multiple consumers genuinely need the same source.
7. Model complex transitions explicitly; reducers/state machines may help.
8. Keep server cache concerns separate from ephemeral UI state.

## Common failure modes
- Duplicating API records into multiple component stores.
- Storing derived totals/counts that become stale.
- Putting every interaction in a global store.
- Mixing URL filters with unrelated transient modal state.
- Updating nested state through mutation.
- Creating circular feature dependencies through a global store.

## React-specific note
React's official guidance recommends avoiding redundant, duplicate, and deeply nested state; group related state and ensure a single source of truth where appropriate. These principles apply conceptually beyond React, even though implementation APIs differ.

## Sources
- React choosing state structure: https://react.dev/learn/choosing-the-state-structure
- React managing state: https://react.dev/learn/managing-state

## Verification
Official React state guidance reviewed. No state library or application implementation was benchmarked. **PARTIALLY VERIFIED.**