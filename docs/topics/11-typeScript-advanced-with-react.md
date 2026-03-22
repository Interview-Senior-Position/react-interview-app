# TypeScript Advanced with React

Interviews increasingly include TS correctness because it prevents whole categories of UI bugs.

## Typing props (the basics that must be right)

- Use interfaces/types for component props.
- Avoid `any` for props and state where possible.
- For optional props, use `?:` and handle undefined explicitly.

```tsx
interface ButtonProps {
  label: string
  onClick: () => void
  disabled?: boolean
}

function Button({ label, onClick, disabled }: ButtonProps) {
  return <button onClick={onClick} disabled={disabled}>{label}</button>
}
```

## Typing children

Common patterns:

- `children?: React.ReactNode` for “may or may not render”
- `children: React.ReactNode` for “required”

```tsx
interface LayoutProps {
  children: React.ReactNode
}

function Layout({ children }: LayoutProps) {
  return <div>{children}</div>
}
```

## Typing event handlers

Use the correct event types, e.g.:

- `React.ChangeEvent<HTMLInputElement>`
- `React.FormEvent<HTMLFormElement>`
- `React.MouseEvent<HTMLButtonElement>`

```tsx
// Event handler types
onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
onSubmit: (e: React.FormEvent<HTMLFormElement>) => void
onClick: (e: React.MouseEvent<HTMLButtonElement>) => void
```

Scenarios:

- Passing an event handler to a different element type (mismatched generic) causes type errors.
- Correct by typing the handler for the actual element or writing a wrapper with the correct signature.

## useReducer typing

Model:

- state type
- action discriminated union with `type` field

Then ensure:

- reducer returns state
- switch statement is exhaustive (use `never` in TS for unreachable branches)

```tsx
function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'a': return ...
    case 'b': return ...
    default: {
      const _: never = action
      return state
    }
  }
}
```

## Typing discriminated unions (the interview superpower)

Given:

- `type: 'loading' | 'success' | 'error'`

You can:

- switch on `status.type`
- narrow types automatically inside each branch

## Refs and DOM typing

- `useRef<HTMLDivElement | null>(null)` for DOM element refs
- avoid assuming ref is non-null before mount

```tsx
const inputRef = useRef<HTMLInputElement | null>(null)

if (inputRef.current) {
  inputRef.current.focus()
}
```

## `forwardRef` and component typing

If asked, explain:

- `forwardRef` lets parent pass refs down to an inner DOM node
- you type the forwarded ref and props separately

## Scenario drills

1. **“My reducer switch misses a branch but TypeScript doesn’t warn.”**
   - fix: add exhaustive check with `never`.

2. **“I get `Object is possibly 'null'` when using a ref.”**
   - fix: guard with null checks or ensure usage occurs after mount.

3. **“useState infers wrong type.”**
   - cause: initial state `null` or `[]` without generic can infer `never[]` or `null` too narrowly
   - fix: provide generic: `useState<MyType | null>(null)` or `useState<MyItem[]>([])`.

```tsx
const [user, setUser] = useState<User | null>(null)
const [items, setItems] = useState<Item[]>([])
```

4. **“Type mismatch for event handler.”**
   - fix: type handler for the actual element type (input/select/form/button).

## Interview-ready explanation style

Use phrases like:

- “I model UI state with discriminated unions so error/success paths are type-safe.”
- “I use exhaustive reducer switches to prevent missing transitions.”

---
**<-** [Previous: Testing React and Debugging Toolbox](10-testing-react-and-debugging-toolbox.md) | [Docs Index](../README.md) | [Next: Accessibility Security and UX Edge Cases ->](12-accessibility-security-and-ux-edge-cases.md)
