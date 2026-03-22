# Scenario Bank and FAQ

This is the “drill” document. Use it like:

1. Pick a symptom/question
2. Answer with:
   - what is most likely happening
   - what evidence you would check
   - the smallest safe fix
3. Repeat until you can do it under time pressure

## Debugging flow (use in almost every scenario)

1. Confirm which render/state you are observing (React DevTools)
2. Check identity:
   - list keys
   - conditional mounting/unmounting
   - whether remount is happening (focus loss, state reset)
3. Check effect timing:
   - missing dependency vs unstable dependency
   - stale closure vs out-of-order async
4. Check immutability:
   - mutated objects/arrays
   - updates based on previous state incorrectly
5. Check async lifecycle:
   - request aborted/unmounted?
   - cleanup missing?
6. Only then reach for optimizations (memo/useMemo) and architecture changes.

## Hooks and state scenarios

1. **“Click handler runs but UI does not change.”**
   - likely causes: state not updated, wrong state variable, mutation + same reference, stale closure
   - evidence: DevTools shows state value, compare with expected
   - fix: update immutably and/or use functional state updates

2. **“setState appears to use the old value.”**
   - likely causes: closure over old state, multiple updates in same tick, effect dependencies wrong
   - fix: use functional updater form or add correct dependencies and memoize handlers when needed

3. **“Infinite re-render / infinite effect loop.”**
   - likely causes:
     - effect updates state that triggers effect again
     - dependencies include a value that changes every render (inline objects/functions)
   - fix: split effects, depend on stable primitives, compute derived values during render, guard updates

4. **“Effect runs when it shouldn’t.”**
   - likely cause: dependency array includes unstable references
   - fix: memoize dependencies or move derived computation outside effect

5. **“Effect never runs / runs only once.”**
   - likely causes:
     - missing dependencies but you need to react to changes
     - condition prevents hook/logic or early return
   - fix: adjust dependency array and restructure conditional logic to keep hooks unconditional

6. **“After navigating away, I get memory leak warnings.”**
   - likely causes: async promise resolves after unmount, interval not cleared, subscription not cleaned up
   - fix: add cleanup and abort; guard state updates

## Keys and reconciliation scenarios

1. **“Inputs lose cursor position or focus after updates.”**
   - likely causes: unstable keys, remounting children due to key changes or conditional tree changes
   - fix: use stable unique keys and avoid remounting

2. **“Wrong item details show for selected row.”**
   - likely causes: index keys, mapping mismatch, duplicate keys
   - fix: ensure key matches the business identity and is unique

3. **“List reorder causes surprising state swaps.”**
   - likely causes: keys tied to index or changing identity
   - fix: key on stable id; preserve identity through reorder

## JSX/conditional rendering scenarios

1. **“It renders '0' or 'false' text.”**
   - likely cause: `condition && expr` where expr can be `0`/`false`
   - fix: use ternary with `null` or explicit guards

2. **“Conditional block disappears but state should have persisted.”**
   - likely cause: unmount/remount due to conditional rendering; local state resets
   - fix: keep the component mounted and toggle visibility/disabled, or lift state up

## Async data fetching scenarios

1. **“Search results show wrong list for current input.”**
   - likely cause: out-of-order requests and stale responses
   - fix: abort previous request or ignore stale response with request id/version

2. **“Loading spinner never stops.”**
   - likely causes: missing `finally`, error path not updating state, effect cleanup aborted without setting state
   - fix: ensure consistent request state transitions in all paths

3. **“Optimistic UI reverts unexpectedly.”**
   - likely cause: race between optimistic updates and server confirmation or multiple concurrent mutations
   - fix: reconcile using canonical server response; queue/sequence mutations when needed

4. **“Pagination refetch loops.”**
   - likely cause: effect dependencies change every render or cursor is unstable
   - fix: depend on stable cursor values; memoize query params

## Routing and navigation scenarios

1. **“Back button behaves strangely after redirects.”**
   - likely causes: using push instead of replace (guard logic)
   - fix: use replace for auth redirects and errors as appropriate

2. **“Protected route redirects even when logged in.”**
   - likely cause: auth state not resolved yet; redirect logic doesn’t account for “loading auth”
   - fix: add `authResolved`/`isCheckingAuth` guard to prevent premature redirects

3. **“Refresh on a deep route returns 404.”**
   - likely cause: server lacks SPA fallback routing
   - fix: add rewrite to serve `index.html` for unknown routes

4. **“Route parameters don’t update.”**
   - likely cause: component state derived once (not from params) or effect missing params in dependencies
   - fix: derive from location/params or reset state on param changes

## Performance scenarios

1. **“App becomes slow after adding a big list.”**
   - likely causes: expensive render work, re-rendering entire list on minor changes
   - fix: memoize row components, reduce parent ownership, virtualize large lists

2. **“React memo/useMemo doesn’t improve anything.”**
   - likely cause: dependencies change every render so memoization is ineffective
   - fix: stabilize inputs and avoid inline object/function props

3. **“Profiling shows frequent re-renders.”**
   - fix approach:
     - identify what changed (props/state/context)
     - decouple context boundaries
     - move computations into memoized/selective state

## Testing scenarios

1. **“Test flakes”**
   - likely causes: missing awaits, relying on timing, not waiting for async UI transitions
   - fix: use `findBy*`/`waitFor`, and await user events

2. **“act warning”**
   - likely cause: async updates not awaited properly
   - fix: await the interaction/async queries

3. **“Mocked request doesn’t work”**
   - likely causes: mock setup order incorrect, wrong URL key, missing required headers
   - fix: ensure mocks are configured before rendering and match the actual request

## TypeScript scenarios

1. **“TypeScript allows impossible state”**
   - fix: model as discriminated unions; make illegal states unrepresentable

2. **“Exhaustiveness check not working”**
   - fix: use `never` in reducer switch and ensure union includes all variants

3. **“Ref is possibly null”**
   - fix: null-check before usage or guard with lifecycle/effect timing

## Accessibility scenarios

1. **“Error message not announced to screen readers.”**
   - fix: connect error to input with `aria-describedby` and consider `role="alert"` or live regions when appropriate

2. **“Buttons not focusable / keyboard inaccessible.”**
   - fix: use semantic elements; ensure tab order and visible focus styles

## FAQ

**Q: Is it okay to use state for everything?**
**
   A: No. Derive when you can; keep state for user input and async/status where necessary.

**Q: Should I always add dependency arrays to effects?**
**
   A: For correctness, dependencies should include all values used in the effect that can change. If you intentionally want “run once”, document why and avoid reading stale values.

**Q: When should I optimize performance?**
**
   A: When you have evidence. Use profiling first, then choose the smallest fix (memoize, split, reduce re-renders, virtualize).

---
**<-** [Previous: Build Tooling Production Quality](13-build-tooling-production-quality.md) | [Docs Index](../README.md) | [Next: Study Plan and Scope ->](00-study-plan-and-scope.md)
