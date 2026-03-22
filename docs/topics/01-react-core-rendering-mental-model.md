# React Core: Rendering, Reconciliation, Identity

This file targets the interview foundation: if your mental model is right, most “hard” React bugs become predictable.

## What React “is” in practice (interview-level)

React is a UI state machine:

- You call components like functions (with hooks rules applied)
- React runs your render to produce a description of the UI (the element tree)
- React reconciles the new description with the previous one
- React commits the minimal changes to the DOM

You should describe that as two phases:

- **Render phase**: execute component functions to compute the next tree (no DOM writes here)
- **Commit phase**: apply updates to the DOM and run lifecycle/cleanup work that depends on the DOM

## Key concepts to explain crisply

1. **Component purity**
   - A render should be deterministic given props/state.
   - Side effects belong in effects, not in render.

2. **Identity**
   - Component instances are associated with positions in the tree (and keys for lists).
   - Identity affects state preservation and whether React reuses or recreates instances.

3. **Reconciliation**
   - React diffs “old tree vs new tree” to compute what to update.
   - When identity is stable, React can preserve state and avoid remounts.

4. **Render can be repeated**
   - React may render more times than you expect (especially under development tools).
   - Render must remain safe to repeat.

## Rules that frequently become scenarios

- **Rule: Don’t mutate state/props**
  - If you modify an object in place and call `setState` with the same reference, React often cannot detect change correctly.

```tsx
// BAD: mutate in place
const [obj, setObj] = useState({ count: 0 })
obj.count++
setObj(obj)  // React may not detect change

// GOOD: create new reference
setObj(prev => ({ ...prev, count: prev.count + 1 }))
```

- **Rule: Stable keys in lists**
  - Keys define identity for list items. Bad keys cause state/DOM mismatches.

- **Rule: Side effects in effects**
  - Logging, subscriptions, timers, network calls should generally be in `useEffect` (or hooks that do that).

```tsx
// BAD: side effect in render
function Component() {
  fetch('/api')  // Don't!
  return <div />
}

// GOOD: effect
function Component() {
  useEffect(() => {
    fetch('/api')
  }, [])
  return <div />
}
```

## Scenario drills (what interviewers commonly ask)

1. **“My UI doesn’t update after I call setState.”**
   - Root causes to consider:
     - You mutated state in place.
     - You used stale closure values.
     - You updated the wrong state variable.
     - You rely on referential equality to skip work (e.g. memo) and references didn’t change.
   - Evidence:
     - React DevTools: check state value vs displayed UI.
     - Add temporary logs in render and in the event handler/effect.

2. **“Why does clicking item A update item B’s state?”**
   - Most common cause:
     - Unstable keys (e.g. using array index) or keys missing/duplicated.

3. **“Why is my effect running twice?”**
   - In dev: `StrictMode` intentionally double-invokes some lifecycle logic to surface unsafe side effects.
   - Fix:
     - Ensure effects are idempotent and cleanup properly.

4. **“Why is my expensive computation rerunning?”**
   - Render reruns when parent state/props change.
   - Fix options:
     - Move computation behind `useMemo`
     - Reduce prop churn (memoize props)
     - Avoid unnecessary re-renders with `React.memo` (only when it helps)

```tsx
// Move computation behind useMemo
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b)
}, [a, b])
```

## What “re-render” means (and what it does not)

- Render can happen without the DOM changing.
- Reconciliation decides whether DOM changes are necessary.
- Effects are scheduled after commit; render itself should not touch the DOM.

## Interview-ready phrasing

When asked “how does React update the UI?” you can answer:

- “React schedules an update, re-renders the component tree to produce the next element tree, then reconciles against the previous tree to compute minimal DOM changes; identity (especially keys) determines state preservation.”

---
**<-** [Previous: Study Plan and Scope](00-study-plan-and-scope.md) | [Docs Index](../README.md) | [Next: JSX Conditional Lists Keys Performance ->](02-jsx-conditional-lists-keys-performance.md)
