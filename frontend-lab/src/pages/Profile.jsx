import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();
  return (
    <section className="page detail-page">
      <article className="profile-card">
        <div className="profile-avatar" aria-hidden="true">
          {user?.name.charAt(0)}
        </div>
        <div>
          <div className="eyebrow">Protected page</div>
          <h1>{user?.name}</h1>
          <p className="muted">{user?.email}</p>
        </div>
        <dl>
          <dt>Account</dt>
          <dd>Member</dd>
          <dt>Status</dt>
          <dd>Authenticated</dd>
        </dl>
      </article>
    </section>
  );
}
