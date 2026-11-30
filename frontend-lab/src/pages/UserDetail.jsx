import { Link, useParams } from "react-router-dom";
import { users } from "../data/users";

export default function UserDetail() {
  const { id } = useParams();
  const user = users.find((item) => item.id === Number(id));

  if (!user)
    return (
      <section>
        <h1>User not found</h1>
        <Link to="/users">Back to users</Link>
      </section>
    );

  return (
    <section>
      <Link to="/users">All users</Link>
      <h1>{user.name}</h1>
      <p>Role: {user.role}</p>
      <p>Email: {user.email}</p>
      <p>User ID: {user.id}</p>
    </section>
  );
}
