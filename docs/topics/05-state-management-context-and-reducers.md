# State Management Patterns: useReducer, Context, and Predictability

This document covers common “state architecture” choices that come up in interviews.

## `useReducer` basics (when to use)

Use `useReducer` when:

- state updates are complex or multiple fields depend on each other
- actions are explicit (helpful for reasoning/debugging)
- you want to model state transitions (often a small state machine)

Prefer `useState` when:

- updates are simple and localized
- you don’t need explicit action modeling

## Reducer interview points

### Reducers must be pure
No side effects in reducer. If you need async work, do it in effects and dispatch results.

```tsx
// BAD: side effect in reducer
function reducer(state, action) {
  fetch('/api')  // Don't!
  return { ...state }
}

// GOOD: pure reducer, async in effect
function reducer(state, action) {
  switch (action.type) {
    case 'LOADED': return { ...state, data: action.payload }
    default: return state
  }
}
```

### Action modeling
Use a discriminated union (especially with TypeScript) for:

- `type`: the action kind
- `payload`: action data

```tsx
type Action =
  | { type: 'increment'; payload?: number }
  | { type: 'reset' }
  | { type: 'set'; payload: number }

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'increment': return { count: state.count + (action.payload ?? 1) }
    case 'reset': return { count: 0 }
    case 'set': return { count: action.payload }
    default: return state
  }
}
```

### Immutable updates
Reducers should return new objects/arrays instead of mutating.

### Lazy initialization
If initial state is expensive to compute, use the lazy initializer form:

- pass an initializer function to `useReducer`.

## Context: why it exists (and its trade-off)

Context solves “prop drilling” by letting descendants read values without passing through every layer.

Trade-offs:

- updating context value can cause many consumers to re-render
- so you should design context boundaries carefully

```tsx
// Split volatile from static to reduce re-renders
const UserContext = createContext<User | null>(null)
const ThemeContext = createContext<Theme>('light')
// Consumers of ThemeContext don't re-render when User changes
```

## Scenario drills

1. **“My reducer works but UI is slow.”**
   - likely cause: you put frequently changing values in a single context provider
   - fix: split contexts or move volatile values closer to consumers

2. **“My reducer dispatch causes unexpected state shape.”**
   - likely cause: incorrect action payload or missing fields
   - fix: validate action payload types; use exhaustive checks in TypeScript

3. **“I tried to fetch inside reducer.”**
   - issue: reducer should be pure
   - fix: move async into `useEffect` or a dedicated async action handler, then dispatch success/error

4. **“Context updates cause all children to re-render.”**
   - issue: many consumers depend on a changing context value
   - fix: avoid recreating context value objects each render; memoize derived values; split contexts

---
**<-** [Previous: Hooks useState useEffect StrictMode Batching](04-hooks-useState-useEffect-strictmode-batching.md) | [Docs Index](../README.md) | [Next: Performance Memoization Rendering Optimization ->](06-performance-memoization-rendering-optimization.md)
