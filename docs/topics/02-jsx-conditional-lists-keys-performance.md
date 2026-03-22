# JSX, Conditional Rendering, Lists, and Keys

This topic is deceptively interview-heavy because many subtle bugs come from incorrect JSX patterns.

## JSX rules and mental model

- JSX is syntactic sugar for `React.createElement`-like element objects.
- Expressions in JSX use JavaScript rules (truthiness, operator precedence, etc.).
- Props are immutable inputs to a component.

## Conditional rendering patterns (and their edge cases)

### 1. `if` inside components
Preferred for complex conditions because it stays readable:

- “Compute a boolean early, then return different markup.”

### 2. Logical AND (`condition && <UI />`)
Common pitfall:

- `0 && <UI />` yields `0`, which React will render as text (`"0"`), not as “nothing”.
- `false && <UI />` yields `false`, which React renders as nothing.

If the left side can be `0`, use:

- `condition ? <UI /> : null`

```tsx
// BAD: 0 && <UI /> yields 0, React renders "0" as text
{count && <CountDisplay />}

// GOOD: ternary with null
{count ? <CountDisplay /> : null}
{count != null ? <CountDisplay /> : null}
```

### 3. Ternary operator (`condition ? <A /> : <B />`)

Use for:

- Two clear branches

Pitfalls:

- Ensure you return a consistent shape of elements.
- Avoid putting heavy logic directly inside JSX without extraction.

### 4. Switch statements
Good for multi-branch states (status: loading/success/error/empty).

```tsx
switch (status) {
  case 'loading': return <Spinner />
  case 'error': return <Error />
  case 'success': return <Data />
  default: return null
}
```

## Lists and keys (the #1 interview “why”)

### What keys do

Keys help React identify which items are which between renders:

- Stable identity => state preserved and DOM reused
- Unstable identity => remounts, lost input focus, wrong state shown

### What makes a key “bad”

- Using `index` as key when items can be inserted/removed/reordered
- Duplicate keys
- Keys derived from non-unique data (e.g. `name` when names repeat)
- Changing key type/format frequently (e.g. sometimes number sometimes string)

### Where to put the key

The `key` must be on the element returned by the list mapping.

```tsx
// GOOD: key on the element returned by map
items.map(item => <Row key={item.id} item={item} />)

// BAD: never use index when items can reorder
items.map((item, index) => <Row key={index} item={item} />)
```

## Rendering arrays/objects correctly

- React renders primitives (string/number/boolean mostly ignored) and elements.
- It cannot render plain objects; you must map/transform them to elements.

## Fragments and DOM minimization

- Prefer `<>...</>` over adding wrapper `div`s that affect layout.

```tsx
// Shorthand fragment
<>
  <Header />
  <Content />
</>

// With key (for lists)
{items.map(item => (
  <React.Fragment key={item.id}>
    <span>{item.name}</span>
  </React.Fragment>
))}
```
- Avoid unnecessary DOM nesting that can break CSS or accessibility semantics.

## Performance notes tied to JSX

- Avoid creating new inline objects/arrays as props when expensive child components rely on referential equality.
- Keep conditional branches stable when possible (e.g. prefer CSS visibility vs repeatedly mounting/unmounting when state should persist).

## Scenario drills

1. **“My input loses focus after every keystroke.”**
   - Likely cause: unstable keys causing remounts.
   - Fix: stable unique key per item; ensure key does not change with sorting/filtering.

2. **“I render wrong item details.”**
   - Likely cause: index keys or mismatched key/id mapping.
   - Fix: use an id that corresponds to the business identity.

3. **“Conditional rendering shows 0 or false text unexpectedly.”**
   - Likely cause: `condition && expr` where `expr` may be `0`.
   - Fix: guard with ternary: `{value ? <UI/> : null}` or `{value != null ? ... : null}` depending on meaning.

---
**<-** [Previous: React Core Rendering Mental Model](01-react-core-rendering-mental-model.md) | [Docs Index](../README.md) | [Next: Components Props State Immutability ->](03-components-props-state-immutability.md)
