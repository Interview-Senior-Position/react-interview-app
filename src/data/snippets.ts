/**
 * All possible React interview code snippets from the docs and common patterns.
 * Organized by topic for the react-interview-app study materials.
 */

export interface CodeSnippet {
  id: string
  title: string
  code: string
  language: string
  description?: string
}

export interface SnippetTopic {
  id: string
  title: string
  description: string
  snippets: CodeSnippet[]
}

export const snippetTopics: SnippetTopic[] = [
  {
    id: '01-core',
    title: 'React Core: Rendering & Reconciliation',
    description: 'Mental model, render phase, commit phase, identity, reconciliation',
    snippets: [
      {
        id: 'core-setstate-mutation',
        title: 'Don\'t mutate state in place',
        code: `// BAD: mutate in place
const [obj, setObj] = useState({ count: 0 })
obj.count++
setObj(obj)  // React may not detect change

// GOOD: create new reference
setObj(prev => ({ ...prev, count: prev.count + 1 }))`,
        language: 'typescript',
        description: 'React relies on referential equality to detect changes',
      },
      {
        id: 'core-side-effects',
        title: 'Side effects belong in useEffect',
        code: `// BAD: side effect in render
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
}`,
        language: 'typescript',
      },
      {
        id: 'core-usememo-fix',
        title: 'Expensive computation - useMemo',
        code: `// Move computation behind useMemo
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(a, b)
}, [a, b])`,
        language: 'typescript',
      },
      {
        id: 'core-render-phrase',
        title: 'Interview-ready: how React updates UI',
        code: `"React schedules an update, re-renders the component tree
to produce the next element tree, then reconciles against
the previous tree to compute minimal DOM changes; identity
(especially keys) determines state preservation."`,
        language: 'text',
      },
    ],
  },
  {
    id: '02-jsx',
    title: 'JSX, Conditional Rendering, Lists, Keys',
    description: 'JSX rules, conditional patterns, list keys, fragments',
    snippets: [
      {
        id: 'jsx-and-pitfall',
        title: 'Logical AND pitfall (0 renders as "0")',
        code: `// BAD: 0 && <UI /> yields 0, React renders "0" as text
{count && <CountDisplay />}

// GOOD: ternary with null
{count ? <CountDisplay /> : null}
{count != null ? <CountDisplay /> : null}`,
        language: 'typescript',
      },
      {
        id: 'jsx-keys',
        title: 'Keys on list items',
        code: `// Key on the element returned by map
items.map(item => <Row key={item.id} item={item} />)

// NEVER use index when items can reorder
items.map((item, index) => <Row key={index} item={item} />)  // BAD`,
        language: 'typescript',
      },
      {
        id: 'jsx-fragment',
        title: 'Fragments',
        code: `// Prefer shorthand
<>
  <Header />
  <Content />
</>

// Or with key (for lists)
{items.map(item => (
  <React.Fragment key={item.id}>
    <span>{item.name}</span>
  </React.Fragment>
))}`,
        language: 'typescript',
      },
      {
        id: 'jsx-conditional-branches',
        title: 'Conditional rendering patterns',
        code: `// 1. Early return
if (!data) return <Loading />
return <Content data={data} />

// 2. Ternary
{loading ? <Spinner /> : <Data />}

// 3. Switch for multi-state
switch (status) {
  case 'loading': return <Spinner />
  case 'error': return <Error />
  case 'success': return <Data />
  default: return null
}`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '03-components',
    title: 'Components, Props, State, Immutability',
    description: 'Props vs state, immutability, derived state, lifting state',
    snippets: [
      {
        id: 'comp-immutable-update',
        title: 'Immutable updates',
        code: `// Arrays
setItems(prev => [...prev, newItem])
setItems(prev => prev.filter(i => i.id !== id))
setItems(prev => prev.map(i => i.id === id ? { ...i, name } : i))

// Objects
setUser(prev => ({ ...prev, name: newName }))`,
        language: 'typescript',
      },
      {
        id: 'comp-derived-state',
        title: 'Derived state anti-pattern',
        code: `// BAD: syncing props to state
const [items, setItems] = useState(props.items)
useEffect(() => { setItems(props.items) }, [props.items])

// GOOD: derive during render
const sortedItems = useMemo(
  () => [...props.items].sort((a, b) => a.name.localeCompare(b.name)),
  [props.items]
)`,
        language: 'typescript',
      },
      {
        id: 'comp-lift-state',
        title: 'Lifting state up',
        code: `// Move to common ancestor
function Parent() {
  const [value, setValue] = useState('')
  return (
    <>
      <ChildA value={value} onChange={setValue} />
      <ChildB value={value} />
    </>
  )
}`,
        language: 'typescript',
      },
      {
        id: 'comp-refs-vs-state',
        title: 'Refs vs State',
        code: `// Refs: mutable, no re-render
const inputRef = useRef<HTMLInputElement>(null)

// State: triggers re-render
const [value, setValue] = useState('')

// Use ref for DOM access or values that shouldn't trigger UI update`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '04-hooks',
    title: 'Hooks: useState, useEffect, Rules, StrictMode',
    description: 'Rules of hooks, functional updates, dependencies, cleanup',
    snippets: [
      {
        id: 'hooks-functional-update',
        title: 'Functional state update',
        code: `// When next state depends on previous
setCount(prev => prev + 1)
setItems(prev => [...prev, newItem])`,
        language: 'typescript',
      },
      {
        id: 'hooks-deps',
        title: 'Effect dependency rules',
        code: `// Value read inside effect → include in deps
useEffect(() => {
  fetchData(userId)  // userId used
}, [userId])

// Unstable function → memoize or move
const stableFn = useCallback(() => { ... }, [dep])
useEffect(() => { stableFn() }, [stableFn])`,
        language: 'typescript',
      },
      {
        id: 'hooks-cleanup',
        title: 'Effect cleanup',
        code: `useEffect(() => {
  const controller = new AbortController()
  fetch(url, { signal: controller.signal })
    .then(setData)
    .catch(setError)

  return () => controller.abort()  // cleanup
}, [url])`,
        language: 'typescript',
      },
      {
        id: 'hooks-race-condition',
        title: 'Race condition fix (request id)',
        code: `useEffect(() => {
  let cancelled = false
  fetchData(id).then(data => {
    if (!cancelled) setData(data)
  })
  return () => { cancelled = true }
}, [id])`,
        language: 'typescript',
      },
      {
        id: 'hooks-abort-controller',
        title: 'AbortController for fetch',
        code: `useEffect(() => {
  const controller = new AbortController()
  fetch(url, { signal: controller.signal })
    .then(r => r.json())
    .then(setData)
  return () => controller.abort()
}, [url])`,
        language: 'typescript',
      },
      {
        id: 'hooks-infinite-loop',
        title: 'Infinite effect loop fix',
        code: `// BAD: effect updates its dependency
useEffect(() => {
  setSearchParams({ q: query })  // triggers effect again
}, [searchParams, query])

// GOOD: only update when different
useEffect(() => {
  if (searchParams.get('q') !== query) {
    setSearchParams({ q: query })
  }
}, [query])`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '05-state-mgmt',
    title: 'State Management: useReducer, Context',
    description: 'Reducers, Context, action modeling',
    snippets: [
      {
        id: 'reducer-pure',
        title: 'Reducer must be pure',
        code: `// BAD: side effect in reducer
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
}`,
        language: 'typescript',
      },
      {
        id: 'reducer-action-union',
        title: 'Discriminated union actions',
        code: `type Action =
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
}`,
        language: 'typescript',
      },
      {
        id: 'reducer-lazy-init',
        title: 'Lazy reducer initializer',
        code: `const [state, dispatch] = useReducer(reducer, initialArg, init)

// init runs once
function init(initialCount) {
  return { count: initialCount }
}
useReducer(reducer, 0, init)`,
        language: 'typescript',
      },
      {
        id: 'context-split',
        title: 'Split Context to reduce re-renders',
        code: `// Split volatile from static
const UserContext = createContext<User | null>(null)
const ThemeContext = createContext<Theme>('light')

// Consumers of ThemeContext don't re-render when User changes`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '06-performance',
    title: 'Performance: memo, useMemo, useCallback',
    description: 'When and how to optimize renders',
    snippets: [
      {
        id: 'perf-react-memo',
        title: 'React.memo',
        code: `const ExpensiveRow = React.memo(function Row({ item }) {
  return <div>{/* expensive render */}</div>
})

// Only re-renders when item changes (shallow compare)`,
        language: 'typescript',
      },
      {
        id: 'perf-usememo',
        title: 'useMemo',
        code: `const sorted = useMemo(
  () => [...items].sort((a, b) => a.name.localeCompare(b.name)),
  [items]
)`,
        language: 'typescript',
      },
      {
        id: 'perf-usecallback',
        title: 'useCallback',
        code: `const handleClick = useCallback(() => {
  doSomething(id)
}, [id])

<MemoizedChild onClick={handleClick} />`,
        language: 'typescript',
      },
      {
        id: 'perf-inline-props',
        title: 'Inline object/function breaks memo',
        code: `// BAD: new object every render
<Child style={{ color: 'red' }} onClick={() => {}} />

// GOOD: stable reference
const style = useMemo(() => ({ color: 'red' }), [])
const onClick = useCallback(() => {}, [])
<Child style={style} onClick={onClick} />`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '07-forms',
    title: 'Forms: Controlled, Uncontrolled, Validation',
    description: 'Value binding, validation patterns, accessibility',
    snippets: [
      {
        id: 'form-controlled',
        title: 'Controlled input',
        code: `const [value, setValue] = useState('')
<input
  value={value}
  onChange={e => setValue(e.target.value)}
/>`,
        language: 'typescript',
      },
      {
        id: 'form-uncontrolled',
        title: 'Uncontrolled input',
        code: `const inputRef = useRef<HTMLInputElement>(null)
<input ref={inputRef} defaultValue="" />
// Read on submit: inputRef.current?.value`,
        language: 'typescript',
      },
      {
        id: 'form-dont-switch',
        title: 'Don\'t switch controlled/uncontrolled',
        code: `// BAD: sometimes value, sometimes not
<input value={condition ? state : undefined} />

// GOOD: always controlled
<input value={state ?? ''} onChange={...} />`,
        language: 'typescript',
      },
      {
        id: 'form-aria-validation',
        title: 'Accessible validation',
        code: `<input
  aria-invalid={!!error}
  aria-describedby={error ? 'err-1' : undefined}
/>
{error && <span id="err-1">{error}</span>}`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '08-routing',
    title: 'Routing, Navigation, Code Splitting',
    description: 'React Router, lazy loading, protected routes',
    snippets: [
      {
        id: 'route-lazy',
        title: 'React.lazy + Suspense',
        code: `const Dashboard = React.lazy(() => import('./Dashboard'))

<Suspense fallback={<Spinner />}>
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
  </Routes>
</Suspense>`,
        language: 'typescript',
      },
      {
        id: 'route-params',
        title: 'URL params and location',
        code: `const { id } = useParams()
const [searchParams] = useSearchParams()
const location = useLocation()

// Include in effect deps when reacting to navigation
useEffect(() => {
  loadData(id)
}, [id])`,
        language: 'typescript',
      },
      {
        id: 'route-protected',
        title: 'Protected route pattern',
        code: `function ProtectedRoute({ children }) {
  const { user, isResolved } = useAuth()
  if (!isResolved) return <Spinner />
  if (!user) return <Navigate to="/login" replace />
  return children
}`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '09-data-fetching',
    title: 'Data Fetching, Caching, Optimistic UI',
    description: 'Async correctness, abort, caching, optimistic updates',
    snippets: [
      {
        id: 'fetch-request-states',
        title: 'Request state representation',
        code: `type Status = 'idle' | 'loading' | 'success' | 'error'

const [status, setStatus] = useState<Status>('idle')
const [data, setData] = useState<Data | null>(null)
const [error, setError] = useState<Error | null>(null)`,
        language: 'typescript',
      },
      {
        id: 'fetch-abort-unmount',
        title: 'Abort on unmount',
        code: `useEffect(() => {
  const controller = new AbortController()
  fetch(url, { signal: controller.signal })
    .then(setData)
    .catch(setError)
    .finally(() => setStatus('success'))
  return () => controller.abort()
}, [url])`,
        language: 'typescript',
      },
      {
        id: 'fetch-ignore-stale',
        title: 'Ignore stale responses',
        code: `useEffect(() => {
  const requestId = ++lastRequestId
  fetchData(query).then(data => {
    if (requestId === lastRequestId) setData(data)
  })
  return () => { lastRequestId = requestId }
}, [query])`,
        language: 'typescript',
      },
      {
        id: 'fetch-optimistic',
        title: 'Optimistic update flow',
        code: `const previous = data
setData(optimistic)        // 1. Update UI immediately
await mutate().catch(() => {
  setData(previous)        // 2. Rollback on error
})`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '10-testing',
    title: 'Testing React and Debugging',
    description: 'RTL, async tests, act, mocking',
    snippets: [
      {
        id: 'test-queries',
        title: 'RTL queries - prefer role',
        code: `import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

 screen.getByRole('button', { name: /submit/i })
 screen.findByRole('heading')  // async
 screen.queryByRole('alert')   // null if not found`,
        language: 'typescript',
      },
      {
        id: 'test-async',
        title: 'Async test - await',
        code: `await userEvent.click(screen.getByRole('button'))
await screen.findByText('Success')
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument()
})`,
        language: 'typescript',
      },
      {
        id: 'test-act',
        title: 'act() warning fix',
        code: `// BAD: fireEvent without awaiting
fireEvent.click(button)

// GOOD: await user events and findBy*
await userEvent.click(button)
await screen.findByRole('status')`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '11-typescript',
    title: 'TypeScript with React',
    description: 'Props, events, refs, reducers',
    snippets: [
      {
        id: 'ts-props',
        title: 'Props typing',
        code: `interface ButtonProps {
  label: string
  onClick: () => void
  disabled?: boolean
}

function Button({ label, onClick, disabled }: ButtonProps) {
  return <button onClick={onClick} disabled={disabled}>{label}</button>
}`,
        language: 'typescript',
      },
      {
        id: 'ts-children',
        title: 'Children typing',
        code: `interface LayoutProps {
  children: React.ReactNode  // or React.ReactElement
}

function Layout({ children }: LayoutProps) {
  return <div>{children}</div>
}`,
        language: 'typescript',
      },
      {
        id: 'ts-events',
        title: 'Event handler types',
        code: `onChange: React.ChangeEvent<HTMLInputElement>
onSubmit: React.FormEvent<HTMLFormElement>
onClick: React.MouseEvent<HTMLButtonElement>`,
        language: 'typescript',
      },
      {
        id: 'ts-ref',
        title: 'Ref typing',
        code: `const inputRef = useRef<HTMLInputElement | null>(null)

// Guard before use
if (inputRef.current) {
  inputRef.current.focus()
}`,
        language: 'typescript',
      },
      {
        id: 'ts-reducer-exhaustive',
        title: 'Exhaustive reducer with never',
        code: `function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'a': return ...
    case 'b': return ...
    default: {
      const _: never = action
      return state
    }
  }
}`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '12-a11y-security',
    title: 'Accessibility & Security',
    description: 'Semantic HTML, ARIA, XSS',
    snippets: [
      {
        id: 'a11y-semantic',
        title: 'Semantic elements',
        code: `// BAD
<div onClick={handleClick}>Click</div>

// GOOD
<button onClick={handleClick}>Click</button>
<a href="/path">Navigate</a>`,
        language: 'typescript',
      },
      {
        id: 'a11y-modal',
        title: 'Modal accessibility',
        code: `<div role="dialog" aria-modal="true" aria-labelledby="title">
  <h2 id="title">Confirm</h2>
  {/* focus trap, restore focus on close */}
</div>`,
        language: 'typescript',
      },
      {
        id: 'a11y-live',
        title: 'Live regions',
        code: `{message && (
  <div role="status" aria-live="polite">
    {message}
  </div>
)}`,
        language: 'typescript',
      },
      {
        id: 'security-xss',
        title: 'XSS - avoid dangerouslySetInnerHTML',
        code: `// React escapes by default
<p>{userInput}</p>  // Safe

// Only when sanitized
<div dangerouslySetInnerHTML={{ __html: sanitize(html) }} />`,
        language: 'typescript',
      },
    ],
  },
  {
    id: '13-build',
    title: 'Build & Production',
    description: 'Vite, env vars, deployment',
    snippets: [
      {
        id: 'build-env',
        title: 'Environment variables',
        code: `// Vite: VITE_ prefix
import.meta.env.VITE_API_URL

// Never ship secrets to client
// VITE_* is embedded at build time`,
        language: 'typescript',
      },
      {
        id: 'build-spa-fallback',
        title: 'SPA fallback (404 fix)',
        code: `// nginx
location / {
  try_files $uri $uri/ /index.html;
}

// Vercel/Netlify: serve index.html for all routes`,
        language: 'text',
      },
    ],
  },
]
