# Forms: Controlled/Uncontrolled, Validation, and UX Edge Cases

Forms are a frequent interview scenario because they touch state, effects, event handling, and accessibility.

## Controlled vs uncontrolled (must explain)

### Controlled components

- Value is driven by React state.
- On `onChange`, update state.

```tsx
const [value, setValue] = useState('')
<input
  value={value}
  onChange={e => setValue(e.target.value)}
/>
```

Pros:
- predictable single source of truth
- easy validation

Cons:
- lots of re-renders if you control very large forms

### Uncontrolled components

- Value is managed by the DOM (via `defaultValue` or `ref`).
- Use refs to read values on submit.

```tsx
const inputRef = useRef<HTMLInputElement>(null)
<input ref={inputRef} defaultValue="" />
// Read on submit: inputRef.current?.value
```

Pros:
- fewer re-renders for large forms

Cons:
- validation can be trickier to keep consistent

## Switching between controlled and uncontrolled

Avoid this:

- Start with `value={someState}` then later render without `value` (or vice versa).

This can cause warnings and inconsistent behavior.

```tsx
// BAD: sometimes value, sometimes not
<input value={condition ? state : undefined} />

// GOOD: always controlled
<input value={state ?? ''} onChange={...} />
```

## Validation patterns

### Sync validation (on change/blur/submit)

- Decide when validation runs:
  - `onChange` (instant feedback; can be noisy)
  - `onBlur` (common UX)
  - `onSubmit` (safe and deterministic)

### Async validation

For cases like “username availability”:

- Use an abort mechanism (ignore stale responses).
- Represent status: idle/loading/success/error.

### Error display rules

- Keep errors associated with fields.
- Use `aria-invalid` and `aria-describedby` for screen readers.

```tsx
<input
  aria-invalid={!!error}
  aria-describedby={error ? 'err-1' : undefined}
/>
{error && <span id="err-1">{error}</span>}
```
- Don’t block submission with UI lag; validate quickly, then submit.

## Scenario drills

1. **“My input won’t type.”**
   - cause: `value` is set but `onChange` doesn’t update state correctly, or updates wrong field.
   - fix: ensure `onChange` updates the matching state value.

2. **“Validation messages are out of date.”**
   - cause: effect/async validation uses stale closures or out-of-order responses.
   - fix: include correct dependencies, or cancel/ignore stale requests.

3. **“Controlled/uncontrolled warning appears.”**
   - cause: switching `value` presence across renders.
   - fix: keep input controlled from the first render (use empty string defaults).

4. **“On submit, I get old values.”**
   - cause: event handler reads from stale state due to incorrect update flow.
   - fix: use current state for submit; avoid relying on asynchronous state updates inside the same tick without reading next values.

5. **“Checkbox/radio groups behave incorrectly.”**
   - cause: using incorrect input `name`/`checked` mapping, or mixing string/boolean.
   - fix: map checked state explicitly and normalize values.

---
**<-** [Previous: Performance Memoization Rendering Optimization](06-performance-memoization-rendering-optimization.md) | [Docs Index](../README.md) | [Next: Routing Navigation and Code Splitting ->](08-routing-navigation-and-code-splitting.md)
