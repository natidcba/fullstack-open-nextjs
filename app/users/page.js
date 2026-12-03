import Link from "next/link";
import { getDb } from "../../db";
import { users } from "../../db/schema";
import { asc } from "drizzle-orm";

export const metadata = { title: "Users | Blogspace" };

export default async function UsersPage() {
  const allUsers = await getDb().select().from(users).orderBy(asc(users.name));
  return <section>
    <div className="page-heading"><p className="eyebrow">COMMUNITY</p><h1>Users</h1></div>
    {allUsers.length === 0 ? <p className="empty-state">No users have registered yet.</p> :
      <ul className="blog-list">{allUsers.map((user) => <li className="blog-card" key={user.id}>
        <h2><Link href={`/users/${user.username}`}>{user.name}</Link></h2>
        <p className="muted">@{user.username}</p>
      </li>)}</ul>}
  </section>;
}
