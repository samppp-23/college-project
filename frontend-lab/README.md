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

| Path         | Page       | Notes                                                                      |
| ------------ | ---------- | -------------------------------------------------------------------------- |
| `/`          | Home       |                                                                            |
| `/users`     | Users      | search persists via `useLocalStorage`, viewport resize effect with cleanup |
| `/users/:id` | UserDetail | `useParams`                                                                |
| `/login`     | Login      | stub auth (TODO Unit 2)                                                    |
| `/profile`   | Profile    | guarded by `ProtectedRoute` → redirects to `/login`                        |
| `*`          | NotFound   | 404                                                                        |

## Assignment 1.4: State Management

This app uses TanStack Query for server state and Zustand for shared UI state.

- `src/api/users.js` is the API module and owns the base URL.
- `src/hooks/useUsers.js` provides list, detail, and create-user hooks.
- `src/store/ui.js` persists the grid/list view and keeps search UI state.
- Server responses remain in the TanStack Query cache; they are not copied into Zustand.
- JSONPlaceholder is read-only, so successful demo creations patch `['users']` in the cache.
- A real API should use `invalidateQueries({ queryKey: ['users'] })` after mutations so the server remains the source of truth.

Set `VITE_API_URL` to a REST API base URL. By default, the app uses JSONPlaceholder.

## Short answers

- **Server vs client state:** Server state is remote data such as users, while client state is browser-only UI state such as theme, search, and selected view.
- **Redux Toolkit vs Zustand:** Redux Toolkit is preferable for large applications with complex cross-cutting state, middleware, strict conventions, or time-travel debugging.
- **`staleTime`:** It controls how long queried data is considered fresh before an automatic refetch is needed.
