import { useEffect, useState } from "react";
import UserCard from "../components/UserCard";
import { users } from "../data/users";
import { useLocalStorage } from "../hooks/useLocalStorage";

export default function Users() {
  const [search, setSearch] = useLocalStorage("users-search", "");
  const [viewportWidth, setViewportWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth);
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const filtered = users.filter((user) =>
    `${user.name} ${user.role} ${user.email}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  return (
    <section className="page">
      <div className="page-heading">
        <div>
          <div className="eyebrow">Team directory</div>
          <h1>Users</h1>
        </div>
        <span className="viewport-pill">{viewportWidth}px viewport</span>
      </div>
      <label className="search-field">
        <span>Search users</span>
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Name, role, or email"
        />
      </label>
      <div className="user-list">
        {filtered.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
        {filtered.length === 0 && (
          <p className="empty-state">No users match “{search}”.</p>
        )}
      </div>
    </section>
  );
}
