import { useTheme } from "../context/ThemeContext";
import NavBar from "./NavBar";

function SunIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className="h-5 w-5"
      {...props}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="h-5 w-5"
      {...props}
    >
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

const themeButton =
  "inline-flex h-10 w-10 items-center justify-center rounded-card border transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function Layout({ children }) {
  const { theme, setTheme } = useTheme();

  return (
    <>
      <header className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-4 p-4">
          <span className="mr-auto text-lg font-semibold text-fg">
            frontend-lab
          </span>

          <NavBar />

          <button
            type="button"
            onClick={() => setTheme("light")}
            aria-label="Light theme"
            aria-pressed={theme === "light"}
            className={`${themeButton} ${
              theme === "light"
                ? "border-primary bg-primary text-primary-contrast"
                : "border-line text-fg hover:bg-bg"
            }`}
          >
            <SunIcon />
          </button>

          <button
            type="button"
            onClick={() => setTheme("dark")}
            aria-label="Dark theme"
            aria-pressed={theme === "dark"}
            className={`${themeButton} ${
              theme === "dark"
                ? "border-primary bg-primary text-primary-contrast"
                : "border-line text-fg hover:bg-bg"
            }`}
          >
            <MoonIcon />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-4 md:p-8">{children}</main>
    </>
  );
}
