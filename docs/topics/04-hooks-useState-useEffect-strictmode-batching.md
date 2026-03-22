# Hooks: useState, useEffect, Rules, StrictMode, Batching

This is the most common interview area. Interviewers look for:

- correctness (rules of hooks, dependencies)
- understanding runtime behavior (render repeat, effect timing)
- ability to debug

## Rules of Hooks (must answer)

1. Call hooks at the top level of React function components/custom hooks.
2. Don’t call hooks inside loops, conditions, or nested functions.
3. Only call hooks from:
   - React function components
   - custom hooks

Why:

- React uses call order to map hook state to hook calls.

## `useState` interview points

### Functional updates
When next state depends on previous state:

- prefer `setX(prev => next)` to avoid stale prev.

```tsx
setCount(prev => prev + 1)
setItems(prev => [...prev, newItem])
```

### Referential equality and re-renders
React will still re-render in many cases where a setter is called, but you should avoid relying on “if value is equal, no render” guarantees. The safest approach: set state to the actual derived next value.

### Multiple setState in one event
In modern React, updates are generally batched in the same event/task.
Your UI should reflect the final state after the event.

## `useEffect` interview points

### When effects run
Effects run after render commits to the DOM.

### Dependency array correctness

Common mistakes:

- Missing dependencies used inside effect.
- Including unstable objects/functions (causing effect re-run).

Practical rules:

- If a value is read inside the effect, and that value can change between renders, it usually should be in dependencies.
- If a function identity changes every render, either:
  - move logic to the effect dependency, or
  - memoize the function with `useCallback` (when it matters), or
  - restructure code so effect depends on stable primitives.

```tsx
// Value read inside effect -> include in deps
useEffect(() => {
  fetchData(userId)
}, [userId])

// Unstable function -> memoize
const stableFn = useCallback(() => { ... }, [dep])
useEffect(() => { stableFn() }, [stableFn])
```

### Stale closures
If an effect uses a value but dependency array is empty (or missing), it captures the value from the first render and never updates.

### Infinite effect loops
Typical pattern:

- effect updates state
- state update changes dependency
- effect runs again and repeats

Fix by:

- ensuring the effect doesn’t update the dependency it watches unnecessarily
- updating state only when there is a meaningful change
- computing derived values outside the effect

### Cleanup function
Cleanup runs before next effect runs, and on unmount.
Use it to:

- cancel subscriptions/listeners
- clear timers
- abort fetch requests

```tsx
useEffect(() => {
  const controller = new AbortController()
  fetch(url, { signal: controller.signal })
    .then(setData)
    .catch(setError)

  return () => controller.abort()  // cleanup
}, [url])
```

## StrictMode behavior (development)

In development, `StrictMode` may:

- double-invoke certain lifecycle/effect logic to detect unsafe patterns

Therefore:

- your effects should be idempotent
- if you schedule async work, use cleanup to prevent updates after unmount

## Race conditions (async effects)

Scenario:

- request A starts
- user triggers request B before A finishes
- A resolves later and overwrites B’s result

Fix:

- use an `AbortController` and abort previous requests
- or track request id/version and ignore stale responses

```tsx
useEffect(() => {
  let cancelled = false
  fetchData(id).then(data => {
    if (!cancelled) setData(data)
  })
  return () => { cancelled = true }
}, [id])
```

## Scenario drills (answer structure)

For each scenario, explain:

- what value/identity issue exists
- what React behavior is happening
- how you change code safely

Scenarios:

1. **“useEffect runs on every render.”**
   - cause: dependency array includes something that changes identity every render
   - fix: memoize dependencies or depend on stable primitives

2. **“useEffect never runs.”**
   - cause: condition prevents hook usage or dependencies never change (or effect has empty deps but needs to react to changes)
   - fix: adjust dependencies and move condition logic inside effect body

3. **“Infinite loop when syncing URL query params.”**
   - cause: effect updates state that triggers effect again via dependency
   - fix: separate “source of truth” and only update state when target differs

4. **“I see React warning about missing dependencies.”**
   - cause: you used values not listed
   - fix: include dependencies or refactor to avoid reading unstable values

5. **“My event handler uses old state.”**
   - cause: stale closure (e.g. handler defined once, dependencies wrong, or relying on outdated state)
   - fix: use functional updates, or ensure handler sees latest values

6. **“After unmount, I still get setState warnings.”**
   - cause: async promise resolves after unmount
   - fix: cleanup with mounted flag or abort, and guard setState

---
**<-** [Previous: Components Props State Immutability](03-components-props-state-immutability.md) | [Docs Index](../README.md) | [Next: State Management Context and Reducers ->](05-state-management-context-and-reducers.md)
