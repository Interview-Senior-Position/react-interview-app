# Routing, Navigation, and Code Splitting

Many React interview questions include “how would you implement navigation and protect routes?” even if the interviewer is not focused on React Router specifically.

## Core routing concepts (framework-agnostic)

- **Routes** map URL -> UI state.
- **Navigation** updates the URL (history push/replace) and triggers rendering of the matched route.
- **Params** (path params) and **query/search params** represent part of the URL state.
- **Location changes** can trigger effects; treat URL as another “source of truth”.

## React Router mental model (common interview knowledge)

If you use React Router:

- `Link` renders anchor semantics and triggers client-side navigation.
- `useNavigate` performs imperative navigation (button handlers, redirects).
- Hooks like `useParams`, `useSearchParams`, `useLocation` provide URL-derived data.

```tsx
const { id } = useParams()
const [searchParams] = useSearchParams()
const location = useLocation()

// Include in effect deps when reacting to navigation
useEffect(() => {
  loadData(id)
}, [id])
```

## Code splitting (lazy routes)

Typical approach:

- load route components with `React.lazy`
- wrap in `Suspense` with a fallback UI (spinner/skeleton)

```tsx
const Dashboard = React.lazy(() => import('./Dashboard'))

<Suspense fallback={<Spinner />}>
  <Routes>
    <Route path="/dashboard" element={<Dashboard />} />
  </Routes>
</Suspense>
```

Scenarios:

- Ensure your loading fallback is accessible and doesn’t flash layout.
- Avoid deep lazy chains that cause long blocking.

## Protected routes (auth)

Common patterns:

1. Gate by auth state:
   - render a loading state while auth is being determined
   - redirect unauthenticated users

2. Handle “return to”:
   - after login, redirect to the original route

```tsx
function ProtectedRoute({ children }) {
  const { user, isResolved } = useAuth()
  if (!isResolved) return <Spinner />
  if (!user) return <Navigate to="/login" replace />
  return children
}
```

Edge cases:

- auth state can be async (server fetch). Until it resolves, decide: block or show loading.
- avoid redirect loops when route guard and auth callback update location.

## Redirects and relative navigation

- Use replace redirects for “login required” flows so back button behaves correctly.
- Be careful with relative paths in nested routes.

## Scenario drills

1. **“My route params are undefined.”**
   - cause: route mismatch or wrong param name
   - fix: ensure route path defines the param and you read the same key

2. **“I see the wrong page after navigating.”**
   - cause: stale state not keyed to location; using state instead of URL as source
   - fix: derive from `useParams/useLocation` and include location in effect dependencies

3. **“Protected route keeps redirecting forever.”**
   - cause: redirect effect runs before auth resolves, or navigation triggers guard again
   - fix: include an “authResolved” flag in logic; ensure redirects only happen when state is known

4. **“Lazy route never finishes loading.”**
   - cause: missing Suspense boundary or error in dynamic import
   - fix: add Suspense + error boundary; verify import path

---
**<-** [Previous: Forms Validation Controlled Uncontrolled](07-forms-validation-controlled-uncontrolled.md) | [Docs Index](../README.md) | [Next: Data Fetching Caching Error Handling Optimistic ->](09-data-fetching-caching-error-handling-optimistic.md)
