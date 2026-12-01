import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { routes } from "./routes";

export default function App() {
  return (
    <Layout>
      <Routes>
        {routes.map(({ id, path, Component }) => (
          <Route key={id} path={path} element={<Component />} />
        ))}
      </Routes>
    </Layout>
  );
}
