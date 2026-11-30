import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="page home-page">
      <div className="eyebrow">React 19 + Vite</div>
      <h1>Build interfaces that feel effortless.</h1>
      <p className="hero-copy">
        A focused lab for component architecture, routing, hooks, and shared
        application state.
      </p>
      <div className="hero-actions">
        <Link className="button primary" to="/users">
          Explore users
        </Link>
        <Link className="button secondary" to="/login">
          Open login
        </Link>
      </div>
      <div className="feature-grid">
        <article>
          <span>01</span>
          <h2>Components</h2>
          <p>Reusable UI built as a clear, composable tree.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Context</h2>
          <p>Theme and authentication shared across routes.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Routing</h2>
          <p>Nested layouts, parameters, and guarded pages.</p>
        </article>
      </div>
    </section>
  );
}
