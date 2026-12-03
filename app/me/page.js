import Link from "next/link";
import { redirect } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { randomUUID } from "crypto";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth";
import { getDb } from "../../db";
import { users, readingList } from "../../db/schema";
import { markAsReadAction } from "../reading-actions";

export const metadata = { title: "My account | Blogspace" };

export default async function MePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  const db = getDb();
  const userId = Number(session.user.id);
  let [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  if (!user) redirect("/login");
  if (!user.token) {
    const token = randomUUID();
    await db.update(users).set({ token }).where(eq(users.id, userId));
    user = { ...user, token };
  }
  const entries = await db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: { blog: true },
  });
  const unread = entries.filter((entry) => !entry.read);
  const read = entries.filter((entry) => entry.read);

  return <section>
    <div className="page-heading"><p className="eyebrow">YOUR ACCOUNT</p><h1>{user.name}</h1><p className="muted">@{user.username}</p></div>
    <h2>Reading list</h2>
    <h3>Unread</h3>
    {unread.length === 0 ? <p className="muted">No unread blogs.</p> : <ul className="blog-list">{unread.map((entry) => <li className="blog-card" key={entry.id}>
      <h3><Link href={`/blogs/${entry.blog.id}`}>{entry.blog.title}</Link></h3>
      <p className="muted">By {entry.blog.author}</p>
      <form action={markAsReadAction}><input type="hidden" name="id" value={entry.id} /><button className="button" type="submit">Mark as read</button></form>
    </li>)}</ul>}
    <h3>Read</h3>
    {read.length === 0 ? <p className="muted">No completed reading yet.</p> : <ul className="blog-list">{read.map((entry) => <li className="blog-card" key={entry.id}><Link href={`/blogs/${entry.blog.id}`}>{entry.blog.title}</Link></li>)}</ul>}
  </section>;
}
