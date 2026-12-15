import { Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { routes } from "./routes";

function PageSpinner() {
  return (
    <p role="status" className="p-8 text-muted">
      Loading…
    </p>
  );
}

export default function App() {
  return (
    <Layout>
      <Suspense fallback={<PageSpinner />}>
        <Routes>
          {routes.map(({ id, path, Component }) => (
            <Route key={id} path={path} element={<Component />} />
          ))}
        </Routes>
      </Suspense>
    </Layout>
  );
}
