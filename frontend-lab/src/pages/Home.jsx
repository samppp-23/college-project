import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section>
      <h1>Frontend Lab</h1>
      <p>React components, routing, hooks, and context.</p>
      <p>
        <Link to="/users">View users</Link>
      </p>
      <p>
        <Link to="/login">Login</Link>
      </p>
    </section>
  );
}
