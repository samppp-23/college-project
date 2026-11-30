import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section>
      <h1>Page not found</h1>
      <p>The route you requested does not exist.</p>
      <Link to="/">Return home</Link>
    </section>
  );
}
