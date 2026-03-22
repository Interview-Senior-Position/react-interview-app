# Data Fetching, Caching, and Resilience (Optimistic UI)

Interviews often test your ability to handle async correctness, not just “how to call fetch”.

## Core rules for async UI correctness

1. **Out-of-order responses are real**
   - If request A starts, then request B starts, A can resolve after B.
   - You must ignore stale responses.

```tsx
useEffect(() => {
  const requestId = ++lastRequestId
  fetchData(query).then(data => {
    if (requestId === lastRequestId) setData(data)
  })
  return () => { lastRequestId = requestId }
}, [query])
```

2. **Abort on unmount or input change**
   - Use `AbortController` to avoid updating state after leaving the page.

```tsx
useEffect(() => {
  const controller = new AbortController()
  fetch(url, { signal: controller.signal })
    .then(setData)
    .catch(setError)
    .finally(() => setStatus('success'))
  return () => controller.abort()
}, [url])
```

3. **Represent request states**
   - `idle`, `loading`, `success`, `error`

4. **Separate data from view**
   - Keep UI state for form visibility separate from request status/state where possible.

```tsx
type Status = 'idle' | 'loading' | 'success' | 'error'

const [status, setStatus] = useState<Status>('idle')
const [data, setData] = useState<Data | null>(null)
const [error, setError] = useState<Error | null>(null)
```

## Caching (interview vocabulary)

Common caching strategies:

- **Cache + revalidate**: return cached data immediately, then fetch in background (stale-while-revalidate).
- **Cache invalidation**: update the cache after mutations.
- **Deduplication**: if multiple components ask for the same key, share in-flight requests.

If you use a library (like SWR/React Query), interviewers may still ask you to explain:

- what constitutes a cache key
- how invalidation affects refetch
- how retries behave

## Pagination and keying

- Use stable keys for pages (page number, cursor).
- Ensure effects depend on the key/cursor correctly to avoid refetch loops or missing refetch.

## Optimistic UI

Optimistic update flow:

1. Immediately update UI as if mutation succeeded.
2. Send request.
3. On success: finalize (optionally reconcile with server response).
4. On error: roll back to previous state or reconcile with server data.

Key pitfalls:

- you need rollback information (previous value/state snapshot)
- concurrent mutations can conflict; handle ordering or use a mutation queue

```tsx
const previous = data
setData(optimistic)        // 1. Update UI immediately
await mutate().catch(() => {
  setData(previous)        // 2. Rollback on error
})
```

## Retries and backoff

When asked:

- For transient errors, implement a limited retry strategy.
- Avoid retrying for deterministic errors (400/401/403), or make it explicit.

## Scenario drills

1. **“I fetch on search term change, but results are wrong.”**
   - cause: stale closure/out-of-order responses
   - fix:
     - abort previous request
     - or track request id and ignore stale response

2. **“After navigating away, I get warnings about state updates.”**
   - cause: async promise resolves after unmount
   - fix: abort and cleanup; guard setState.

3. **“Optimistic update shows success then later reverts unexpectedly.”**
   - cause: race between optimistic local state and server response
   - fix: reconcile using server response for canonical state; handle mutation ordering.

4. **“Pagination keeps refetching forever.”**
   - cause: effect dependencies include objects/functions that change each render
   - fix: depend only on stable primitives/cursors; memoize parameters.

5. **“Error state doesn’t recover after the next successful request.”**
   - cause: error state not reset on new request
   - fix: reset error/loading at request start; ensure correct state transitions.

---
**<-** [Previous: Routing Navigation and Code Splitting](08-routing-navigation-and-code-splitting.md) | [Docs Index](../README.md) | [Next: Testing React and Debugging Toolbox ->](10-testing-react-and-debugging-toolbox.md)
