import { Link } from "react-router-dom";

export default function UserCard({ user }) {
  return (
    <article className="user-card">
      <div className="avatar" aria-hidden="true">
        {user.name.charAt(0)}
      </div>
      <div>
        <h3>{user.name}</h3>
        <p>{user.role}</p>
      </div>
      <Link className="button secondary" to={`/users/${user.id}`}>
        View
      </Link>
    </article>
  );
}
