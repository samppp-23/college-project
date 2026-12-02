import React from "react";
import { Link, useParams } from "react-router-dom";
import { Card } from "../components/ui/Card.jsx";
import { Button } from "../components/ui/Button.jsx";
import { useUser } from "../hooks/useUsers.js";

export const path = "/users/:id";

const UserDetail = () => {
  const { id } = useParams();
  const { data: user, isPending, isError, error, refetch } = useUser(id);

  if (isPending) return <p role="status">Loading user…</p>;

  if (isError) {
    return (
      <div role="alert" className="space-y-3">
        <p>Failed: {error.message}</p>
        <Button type="button" onClick={refetch}>
          Retry
        </Button>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      <Button as={Link} to="/users" variant="ghost">
        ← All users
      </Button>
      <Card className="flex flex-wrap items-center gap-5">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary text-2xl text-primary-contrast">
          {(user.name ?? "?").charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm text-muted">Team member</p>
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-muted">{user.email}</p>
        </div>
        <dl className="grid gap-2 text-sm">
          <div>
            <dt className="text-muted">Username</dt>
            <dd>{user.username}</dd>
          </div>
          <div>
            <dt className="text-muted">User ID</dt>
            <dd>#{String(user.id).padStart(3, "0")}</dd>
          </div>
        </dl>
      </Card>
    </section>
  );
};

export default UserDetail;
