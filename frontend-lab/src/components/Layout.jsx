import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

export default function Layout() {
  const { theme, toggle } = useTheme();
  const { user, logout } = useAuth();

  return (
    <div className="app-shell">
      <header className="topbar">
        <NavLink className="brand" to="/" aria-label="Frontend Lab home">
          <span className="brand-mark">F</span>
          <span>Frontend Lab</span>
        </NavLink>
        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/users">Users</NavLink>
          {user && <NavLink to="/profile">Profile</NavLink>}
        </nav>
        <div className="nav-actions">
          {user ? (
            <button className="button ghost" onClick={logout}>
              Logout ({user.name})
            </button>
          ) : (
            <NavLink className="button ghost" to="/login">
              Login
            </NavLink>
          )}
          <button
            className="icon-button"
            onClick={toggle}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "☀" : "◐"}
          </button>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
