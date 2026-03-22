# Performance and Rendering Optimization

This topic is about knowing what actually improves performance in React interviews: reducing wasted renders, preventing unnecessary work, and using the profiler to prove it.

## Start with the mental model

React performance issues almost always come from one (or more) of:

- too many renders (components re-render more often than expected)
- too much work per render (expensive calculations or deep trees)
- too much DOM churn (remounts/unnecessary key changes)
- too many subscriptions/effects firing

## The tools React expects you to know

### `React.memo`

- Prevents re-rendering when props are shallowly equal (by default).
- Use when the component is expensive and props change frequently.

Common interview gotchas:

- `React.memo` does not stop re-renders due to:
  - state changes inside the memoized component
  - context changes from above (unless you decouple)
- if you pass a new object/function each render, shallow comparison fails and memo is ineffective.

```tsx
const ExpensiveRow = React.memo(function Row({ item }) {
  return <div>{/* expensive render */}</div>
})
```

### `useMemo`

- Caches the result of a computation between renders.
- Only helps if:
  - computation is expensive
  - dependencies are correct

```tsx
const sorted = useMemo(
  () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
  [items]
)
```

Pitfall:

- putting `useMemo` everywhere without measuring can make code slower/complex and often doesn’t help.

### `useCallback`

- Memoizes function identity.
- Most useful when:
  - passing callbacks to memoized children
  - the child uses referential equality to decide work

Pitfall:

- `useCallback` with wrong dependencies just creates stale functions faster.

```tsx
const handleClick = useCallback(() => {
  doSomething(id)
}, [id])
<MemoizedChild onClick={handleClick} />
```

## Reconciliation-related performance

### Keys and remount costs

- Unstable keys cause remounting and loss of input state/focus.
- If you’re changing keys “just to force rerender”, that’s a common red flag.

### Avoid recreating tree structure unnecessarily

- Ensure conditional branches don’t constantly remount when you want state preservation.
- Prefer stable identity by not changing list keys.

## Profiling: interview-ready approach

When asked “how do you improve performance?”, answer with evidence:

1. Use React DevTools Profiler to locate “why” a component re-rendered.
2. Identify:
   - which prop/context/state changed
   - whether it remounted (keys)
   - whether you have a render-time expensive computation
3. Apply the smallest optimization:
   - move computations behind `useMemo`
   - memoize child with `React.memo`
   - split context/provider boundaries
   - reduce prop churn
4. Re-profile to confirm improvement.

## Scenario drills

1. **“Every keystroke rerenders the whole list.”**
   - likely cause: state is at a parent that owns the entire list
   - fixes:
     - lift state down only where needed
     - memoize row components and stable props

2. **“`useMemo` doesn’t seem to help.”**
   - likely cause: dependencies change every render (e.g. inline objects)
   - fix: stabilize dependencies or move computation closer to stable inputs.

3. **“My memoized child still rerenders.”**
   - likely cause: props are not referentially stable, or context changes
   - fix: memoize props (useCallback/useMemo) or decouple context.

```tsx
// BAD: new object every render
<Child style={{ color: 'red' }} onClick={() => {}} />

// GOOD: stable reference
const style = useMemo(() => ({ color: 'red' }), [])
const onClick = useCallback(() => {}, [])
<Child style={style} onClick={onClick} />
```

4. **“List scrolling is janky.”**
   - likely cause: rendering a large DOM list and expensive layout work
   - fix: virtualization/windowing + reduce per-row render cost.

---
**<-** [Previous: State Management Context and Reducers](05-state-management-context-and-reducers.md) | [Docs Index](../README.md) | [Next: Forms Validation Controlled Uncontrolled ->](07-forms-validation-controlled-uncontrolled.md)
