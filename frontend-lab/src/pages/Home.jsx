import { Card } from "../components/ui/Card";

export default function Home() {
  return (
    <section className="space-y-6">
      <h1 className="text-4xl font-bold tracking-tight">Frontend Lab</h1>

      <Card>
        <p className="text-muted">Welcome home.</p>
      </Card>
    </section>
  );
}
