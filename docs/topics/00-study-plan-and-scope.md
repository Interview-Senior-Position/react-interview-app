# Study Plan and Scope

This document defines what to study, which scenarios to practice, and how to structure your interview answers.

## What this covers

React interview questions usually test three layers:

1. Mental model (rendering, reconciliation, identity)
2. Hook correctness (rules, dependency behavior, strict mode, cleanup)
3. Real-world app behavior (routing, data fetching, caching, forms, testing, performance)

You should be able to answer both:

- "Explain what React does" (principles)
- "Fix my bug" (edge cases and debugging)

## Suggested preparation order

1. Start with React core mental model (rendering and reconciliation)
2. Then cover JSX + lists + keys + conditional rendering
3. Components/props/state and immutability
4. Hooks, effects, strict mode, and common failure modes
5. State management patterns (context/reducer)
6. Performance and optimization (what actually helps)
7. Forms and validation
8. Routing, navigation, and code splitting
9. Data fetching + caching + optimistic UI + error handling
10. Testing and debugging toolbox
11. TypeScript advanced patterns
12. Accessibility, security, and UX edge cases
13. Production build/tooling
14. Finish with the scenario bank and FAQ

## React version and concepts to keep straight

In modern interviews, you may be asked about:

- Functional components only (class components are mostly legacy)
- Hooks and their execution behavior
- `StrictMode` double-invocation in development (to surface unsafe effects)
- Rendering can be interrupted/retried (concurrent rendering concepts)
- `Suspense` and data/route-level loading patterns (even if you don't implement them)

## How to answer "scenarios"

For each scenario, your answer should include:

1. Root cause (what React/JS rule is being violated)
2. Evidence (what you would look for in devtools/logs)
3. Fix (minimal change that preserves correctness)
4. Prevention (the pattern/rule you would apply next time)

## Terminology quick-glossary (use in interviews)

- *Render*: creating the next UI tree (a function call)
- *Reconciliation*: React compares old vs new trees to decide what to update
- *Identity*: how React decides which component instance/state maps to a given location
- *Referential equality*: `===` checks whether two values are the same reference
- *Stale closure*: a function capturing old state/props
- *Effect cleanup*: function run before the next effect or unmount

---
**<-** [Docs Index](../README.md) | [Next: React Core Rendering Mental Model ->](01-react-core-rendering-mental-model.md)
