# frontend-lab — Assignment 1.2: UI Frameworks (React SPA with Vite)

A Vite + React 19 SPA demonstrating component architecture, React Router, Theme/Auth Context, and custom hooks.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build
```

## Structure

```
src/
├── main.jsx                  # StrictMode + BrowserRouter + providers
├── App.jsx                   # nested routes (layout, 404, protected)
├── context/                  # ThemeContext, AuthContext (React 19 style)
├── components/               # Layout, UserCard, ProtectedRoute
├── hooks/                    # useLocalStorage
├── data/users.js             # hard-coded user data
└── pages/                    # Home, Users, UserDetail, Login, Profile, NotFound
```

## Routes

| Path | Page | Notes |
|---|---|---|
| `/` | Home | |
| `/users` | Users | search persists via `useLocalStorage`, viewport resize effect with cleanup |
| `/users/:id` | UserDetail | `useParams` |
| `/login` | Login | stub auth (TODO Unit 2) |
| `/profile` | Profile | guarded by `ProtectedRoute` → redirects to `/login` |
| `*` | NotFound | 404 |

## Short answers

### CSR vs SSR vs SSG (one use case each)

- **CSR (Client-Side Rendering):** The server sends an empty HTML shell; JavaScript renders the UI in the browser. *Use case:* a dashboard behind a login — SEO doesn't matter and the UI is dynamic per user. (This lab is CSR via Vite.)
- **SSR (Server-Side Rendering):** The server renders HTML on every request before sending it. *Use case:* a personalised or SEO-critical page, e.g. a product page that must be indexed and shows user-specific content.
- **SSG (Static Site Generation):** HTML is generated once at build time and served statically. *Use case:* docs, blogs, or marketing pages that change rarely and benefit from fast, cacheable delivery.

### What is hydration?

Hydration is the process where JavaScript "attaches" to server-rendered HTML — re-creating the React tree, binding event listeners, and making the static markup interactive (`hydrateRoot` in React). If the first client render differs from the server HTML (e.g. using `Date.now()` during render), a **hydration mismatch** warning occurs and React re-renders that part of the tree.

### When is Context the wrong tool?

Context broadcasts low-frequency global data (theme, current user) to a subtree. It is the wrong tool when:

1. **Values change frequently** (e.g. every keystroke) — every consumer re-renders on each change, hurting performance.
2. **You need complex state logic, actions, devtools, or data fetching** — Context is not a state-management or server-state library; use a dedicated library (e.g. Zustand, TanStack Query) instead.
3. **Only a few distant components need the data** — prop drilling or composition is often simpler and more explicit than a global provider.
