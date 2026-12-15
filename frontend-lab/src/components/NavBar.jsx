import { NavLink } from "react-router-dom";
import { navLinks } from "../routes";

function NavItem({ label, to, prefetch }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      onMouseEnter={() => prefetch?.()}
      onFocus={() => prefetch?.()}
      className={({ isActive }) =>
        `rounded-card px-3 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          isActive ? "text-primary" : "text-muted hover:bg-bg hover:text-fg"
        }`
      }
    >
      {label}
    </NavLink>
  );
}

export default function NavBar() {
  return (
    <nav aria-label="Main" className="flex flex-wrap items-center gap-1">
      {navLinks.map((link) => (
        <NavItem
          key={link.path}
          to={link.path}
          label={link.label}
          prefetch={link.prefetch}
        />
      ))}
    </nav>
  );
}
