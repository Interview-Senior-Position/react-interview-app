# Components, Props, State, and Immutability

Interviews often check whether you understand what should live where (props vs state) and how to update correctly.

## Props vs State (what to memorize)

- **Props**: inputs from parent. Never mutate them.
- **State**: local data that influences rendering and changes over time.
- If you can compute something from props/state, you probably should not store it as separate state.

## Immutability (why it matters)

React relies on you to update state in a predictable way.

Bad pattern:

- Mutate existing array/object in place
- Call state setter with the same reference

Good pattern:

- Create a new array/object with updates (`map`, `filter`, spread, structured copy)

```tsx
// Arrays
setItems(prev => [...prev, newItem])
setItems(prev => prev.filter(i => i.id !== id))
setItems(prev => prev.map(i => i.id === id ? { ...i, name } : i))

// Objects
setUser(prev => ({ ...prev, name: newName }))
```

## Derived state (common anti-pattern)

Anti-pattern:

- Storing a value in state that is already available via props, then trying to keep them “in sync”.

Preferred:

- Compute derived values during render from existing state/props.
- Or, if you truly need state synchronization, use a reducer/effect carefully and document the rule.

```tsx
// BAD: syncing props to state
const [items, setItems] = useState(props.items)
useEffect(() => { setItems(props.items) }, [props.items])

// GOOD: derive during render
const sortedItems = useMemo(
  () => [...props.items].sort((a, b) => a.name.localeCompare(b.name)),
  [props.items]
)
```

## Lifting state up

If multiple components need the same state:

1. Move the state to their nearest common ancestor.
2. Pass it down via props.
3. Provide callbacks to update it.

```tsx
function Parent() {
  const [value, setValue] = useState('')
  return (
    <>
      <ChildA value={value} onChange={setValue} />
      <ChildB value={value} />
    </>
  )
}
```

## When to use refs instead of state

Refs are for:

- Storing mutable values that do not trigger re-render
- Accessing DOM nodes or imperative APIs

Avoid:

- Storing UI state you expect to reflect immediately (state usually fits better)

## Scenario drills

1. **“I update state but UI still shows the old value.”**
   - Check:
     - did you mutate state in place?
     - did you call the setter with the correct next value?
     - are you reading stale state inside a callback?

2. **“My list updates but the wrong item’s UI changes.”**
   - Usually keys (see keys file), but also state mapping errors (using wrong id).

3. **“I copied props into state and now it gets out of sync.”**
   - Root cause: derived-from-props state without correct sync logic.
   - Fix:
     - remove state copy if it can be derived
     - otherwise implement a synchronization rule that responds to the relevant prop changes.

4. **“Why do child renders happen even though I didn’t change props?”**
   - Possible cause:
     - parent re-render created new callback props (new reference)
     - child depends on object/array props created inline
   - Fix options:
     - memoize callbacks/values
     - or accept re-renders if not expensive; optimize after measuring.

---
**<-** [Previous: JSX Conditional Lists Keys Performance](02-jsx-conditional-lists-keys-performance.md) | [Docs Index](../README.md) | [Next: Hooks useState useEffect StrictMode Batching ->](04-hooks-useState-useEffect-strictmode-batching.md)
