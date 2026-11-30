import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page not-found">
      <span>404</span>
      <h1>Page not found</h1>
      <p>The route you requested does not exist.</p>
      <Link className="button primary" to="/">
        Return home
      </Link>
    </section>
  );
}
