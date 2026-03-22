# Accessibility, Security, and UX Edge Cases

Interviewers often assess whether you understand “UI correctness” beyond visuals.

## Accessibility (a11y) essentials

### Use semantic HTML first

- `button` for actions
- `a` for navigation links
- `form` and `label` for input groups

This reduces the need for complex ARIA.

```tsx
// BAD
<div onClick={handleClick}>Click</div>

// GOOD
<button onClick={handleClick}>Click</button>
<a href="/path">Navigate</a>
```

### Keyboard and focus

- Ensure all interactive UI is reachable via keyboard.
- For dialogs/modals:
  - trap focus inside
  - restore focus on close
  - provide `aria-modal` and an accessible label

```tsx
<div role="dialog" aria-modal="true" aria-labelledby="title">
  <h2 id="title">Confirm</h2>
</div>
```

### ARIA basics (only when needed)

Good ARIA use:

- `aria-invalid` on invalid inputs
- `aria-describedby` pointing to error/help text ids
- `role="status"` or `aria-live` for announcements

```tsx
{message && (
  <div role="status" aria-live="polite">
    {message}
  </div>
)}
```

Anti-pattern:

- using `div` with click handlers instead of buttons/links

### Scenario drills (a11y)

1. **“Screen reader doesn’t announce errors.”**
   - fix: associate error text with `aria-describedby` and ensure live regions when appropriate.

2. **“Modal is open but keyboard focus escapes.”**
   - fix: focus trap + restore focus on close.

3. **“I used divs instead of buttons.”**
   - fix: use semantic elements and proper event handling.

## Security considerations (React-specific)

### XSS

- React escapes strings by default, so `{userInput}` is generally safe.
- Only use `dangerouslySetInnerHTML` when you sanitize.

```tsx
// React escapes by default - safe
<p>{userInput}</p>

// Only when sanitized
<div dangerouslySetInnerHTML={{ __html: sanitize(html) }} />
```

Scenario:

- “User input contains `<script>` tags; can I execute them?”
  - answer: you should not render raw HTML without sanitization.

### Injection via attributes

- Ensure URLs are validated/escaped.
- Beware using untrusted values in `src`/`href` without checks if that could enable dangerous protocols.

### Auth/token handling (high-level)

General best practices:

- never hardcode secrets in frontend bundles
- prefer HTTP-only cookies for sensitive tokens when possible
- protect endpoints server-side (React alone cannot enforce security)

### CSRF (when using cookies)

- If you rely on cookies for auth, you must protect against CSRF on the server.

## UX correctness edge cases

### Loading and empty states

- Always render a deterministic empty/loading state; avoid layout shifts.
- Provide explanatory copy for empty lists (why empty + what action user can take).

### Error messages

- Errors should be actionable (what happened + how to recover).
- Never leak sensitive details.

## Interview-ready answers

When asked “How do you ensure it’s accessible/secure?”:

- Mention semantics first
- Mention ARIA only where necessary
- Mention keyboard/focus
- Mention XSS escaping/sanitization and server-side security boundaries

---
**<-** [Previous: TypeScript Advanced with React](11-typeScript-advanced-with-react.md) | [Docs Index](../README.md) | [Next: Build Tooling Production Quality ->](13-build-tooling-production-quality.md)
