# Testing React and Debugging Toolbox

This document focuses on interview expectations:

- You can write tests that reflect user behavior
- You know how to test async code and effects safely
- You can debug with the right evidence

## Testing philosophy (interview framing)

Prefer tests that answer:

- “Does the user see the right UI for the given inputs?”
- “When the user interacts, do we call actions / update state as expected?”

Avoid:

- testing internal implementation details (how hooks are implemented)
- brittle selectors tied to markup structure

## React Testing Library core rules

### Queries

- Prefer `getByRole` / `findByRole` for accessibility-aligned queries.
- Use `userEvent` over `fireEvent` for realistic interactions.

```tsx
screen.getByRole('button', { name: /submit/i })
screen.findByRole('heading')  // async
screen.queryByRole('alert')   // null if not found
```

### Async testing

- Use `findBy*` when expecting an element to appear due to async work.
- Use `waitFor` to wait for an assertion to pass.

Key pitfall:

- Always assert on what the user would observe, not just internal calls.

```tsx
await userEvent.click(screen.getByRole('button'))
await screen.findByText('Success')
await waitFor(() => {
  expect(screen.getByText('Loaded')).toBeInTheDocument()
})
```

## Mocking network and side effects

Common approach:

- Mock `fetch` or use a request-mocking library (e.g. MSW).
- For effects, ensure your mocks support cancellation/abort if you implement it.

## Testing effects (cleanup correctness)

Scenarios to test:

- abort requests on unmount
- event listeners removed on unmount
- no state updates after unmount

## Common interview scenarios

1. **“My test passes sometimes but fails in CI.”**
   - cause: missing awaits in async interactions
   - fix: use `await` with `findBy*`, `userEvent`, and waitFor where needed

2. **“act() warning in console.”**
   - cause: async updates not wrapped/awaited properly
   - fix: await the user interaction and/or the async queries; ensure you await promises triggered by events

3. **“I can’t find the element.”**
   - cause: query timing; component renders later (loading state -> success)
   - fix: use `findBy*` and assert intermediate loading UI too

4. **“I mocked fetch but component still calls the real fetch.”**
   - cause: incorrect mock scope or mock not applied before render
   - fix: set up mocks before rendering the component under test

## Debugging toolbox (what to mention live)

- React DevTools:
  - inspect props/state at the time of UI mismatch
  - use Profiler to find expensive or repeated renders
- Browser DevTools:
  - check Network tab for request order and response timing
  - check console warnings (React key warnings, effect dependency warnings)

## Scenario-based answer pattern

When asked “how do you test this?”:

1. Identify user-observable states
2. Provide a minimal set of mocks
3. Assert transitions (loading -> success/error)
4. Assert cleanup (abort/unmount behaviors) if it’s part of the contract

---
**<-** [Previous: Data Fetching Caching Error Handling Optimistic](09-data-fetching-caching-error-handling-optimistic.md) | [Docs Index](../README.md) | [Next: TypeScript Advanced with React ->](11-typeScript-advanced-with-react.md)
