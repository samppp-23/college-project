# Assignment 1.4 Notes

## Short answers

- **Server state vs client state:** Server state is remote, potentially stale data such as users returned by an API. Client state belongs to the browser/UI, such as the selected view, search text, theme, or open modal.
- **Why choose Redux Toolkit over Zustand:** Redux Toolkit is the better fit for a large application with complex, cross-cutting client state, strict conventions, middleware, or time-travel/debugging requirements.
- **What `staleTime` does:** `staleTime: 30_000` keeps an active query's cached data considered fresh for 30 seconds, preventing an automatic refetch during that interval.

## Cache invalidation

`invalidateQueries` is preferred when the server is the source of truth because it marks server-backed data stale and lets TanStack Query refetch the authoritative response. The JSONPlaceholder API is read-only, so this assignment patches `['users']` in the cache after a successful demo creation. With the Unit 2 users API, the mutation should use `invalidateQueries({ queryKey: ['users'] })` instead.

## UI state

Zustand stores only UI choices: persisted grid/list view and the search value. Query results remain in TanStack Query; they are never copied into the Zustand store.
