import { Link, useParams } from "react-router-dom";
import { users } from "../data/users";

export default function UserDetail() {
  const { id } = useParams();
  const user = users.find((item) => item.id === Number(id));

  if (!user)
    return (
      <section className="page">
        <h1>User not found</h1>
        <Link className="button secondary" to="/users">
          Back to users
        </Link>
      </section>
    );

  return (
    <section className="page detail-page">
      <Link className="back-link" to="/users">
        ← All users
      </Link>
      <article className="profile-card">
        <div className="profile-avatar" aria-hidden="true">
          {user.name.charAt(0)}
        </div>
        <div>
          <div className="eyebrow">Team member</div>
          <h1>{user.name}</h1>
          <p className="muted">{user.role}</p>
        </div>
        <dl>
          <dt>Email</dt>
          <dd>{user.email}</dd>
          <dt>User ID</dt>
          <dd>#{String(user.id).padStart(3, "0")}</dd>
        </dl>
      </article>
    </section>
  );
}
