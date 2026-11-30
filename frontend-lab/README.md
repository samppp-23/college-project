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
