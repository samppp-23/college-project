import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button.jsx";
import { Card } from "../components/ui/Card.jsx";
import { useCreateUser, useUsers } from "../hooks/useUsers.js";
import { useUiStore } from "../store/ui.js";

export default function Users() {
  const {
    data: users = [],
    isPending,
    isError,
    error,
    refetch,
    isFetching,
  } = useUsers();
  const createUser = useCreateUser();
  const view = useUiStore((state) => state.view);
  const search = useUiStore((state) => state.search);
  const setView = useUiStore((state) => state.setView);
  const setSearch = useUiStore((state) => state.setSearch);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const filtered = users.filter((user) =>
    `${user.name ?? ""} ${user.email ?? ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  function handleCreate(event) {
    event.preventDefault();
    createUser.mutate(
      { name: name.trim(), email: email.trim() },
      {
        onSuccess: () => {
          setName("");
          setEmail("");
        },
      },
    );
  }

  if (isPending) return <p role="status">Loading users…</p>;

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
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-muted">Team directory</p>
          <h1 className="text-3xl font-bold">Users</h1>
        </div>
        {isFetching && <small role="status">Refreshing…</small>}
      </div>

      <Card>
        <form className="grid gap-3 sm:grid-cols-3" onSubmit={handleCreate}>
          <label className="grid gap-1 text-sm">
            Name
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="rounded-card border border-line bg-bg px-3 py-2"
              placeholder="Ada Lovelace"
            />
          </label>
          <label className="grid gap-1 text-sm">
            Email
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="rounded-card border border-line bg-bg px-3 py-2"
              placeholder="ada@example.com"
            />
          </label>
          <div className="flex items-end">
            <Button type="submit" disabled={createUser.isPending}>
              {createUser.isPending ? "Adding…" : "Add user"}
            </Button>
          </div>
        </form>
        {createUser.isError && (
          <p role="alert" className="mt-3 text-red-600">
            Could not add user: {createUser.error.message}
          </p>
        )}
      </Card>

      <div className="flex flex-wrap items-center gap-3">
        <label className="flex-1">
          <span className="sr-only">Search users</span>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full rounded-card border border-line bg-surface px-3 py-2"
            placeholder="Search name or email"
          />
        </label>
        <Button
          type="button"
          variant={view === "grid" ? "primary" : "ghost"}
          aria-pressed={view === "grid"}
          onClick={() => setView("grid")}
        >
          Grid
        </Button>
        <Button
          type="button"
          variant={view === "list" ? "primary" : "ghost"}
          aria-pressed={view === "list"}
          onClick={() => setView("list")}
        >
          List
        </Button>
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted">No users match “{search}”.</p>
      ) : (
        <ul
          className={
            view === "grid"
              ? "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              : "grid gap-3"
          }
        >
          {filtered.map((user) => (
            <li key={user.id}>
              <Card className="flex h-full items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-contrast">
                  {(user.name ?? "?").charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold">{user.name}</h2>
                  <p className="truncate text-sm text-muted">{user.email}</p>
                </div>
                <Button as={Link} to={`/users/${user.id}`} variant="ghost">
                  View
                </Button>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
