import Link from "next/link";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth";
import { getDb } from "../../db";
import { users, readingList } from "../../db/schema";
import { markAsReadAction, generateApiTokenAction } from "../reading-actions";
export const metadata = { title: "My account | Blogspace" };

export default async function MePage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  const db = getDb();
  const userId = Number(session.user.id);
  const [user] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  if (!user) redirect("/login");
  const entries = await db.query.readingList.findMany({ where: eq(readingList.userId, userId), with: { blog: true } });
  const unread = entries.filter((entry) => !entry.read);
  const read = entries.filter((entry) => entry.read);
  return <section>
    <div className="page-heading" data-testid="user-profile"><p className="eyebrow">YOUR ACCOUNT</p><h1 data-testid="user-name">{user.name}</h1><p className="muted" data-testid="user-username">@{user.username}</p></div>
    <section data-testid="reading-list-section"><h2>Reading list</h2>
      {entries.length === 0 && <p className="empty-state" data-testid="empty-reading-list">Your reading list is empty.</p>}
      <div data-testid="unread-section"><h3>Unread</h3>
        {unread.length === 0 ? <p className="muted" data-testid="no-unread-blogs">No unread blogs.</p> :
          <ul className="blog-list">{unread.map((entry) => <li className="blog-card" key={entry.id}>
            <h3><Link href={`/blogs/${entry.blog.id}`}>{entry.blog.title}</Link></h3><p className="muted">By {entry.blog.author}</p>
            <form action={markAsReadAction}><input type="hidden" name="id" value={entry.id} /><button className="button" data-testid={`mark-read-${entry.id}`} type="submit">Mark as read</button></form>
          </li>)}</ul>}
      </div>
      <div data-testid="read-section"><h3>Read</h3>
        {read.length === 0 ? <p className="muted">No completed reading yet.</p> :
          <ul className="blog-list">{read.map((entry) => <li className="blog-card" key={entry.id}><Link href={`/blogs/${entry.blog.id}`}>{entry.blog.title}</Link></li>)}</ul>}
      </div>
    </section>
    <section className="token-panel" data-testid="api-token-section"><h2>API token</h2>
      {!user.token && <p className="muted" data-testid="no-token-message">You have not generated an API token yet.</p>}
      {user.token && <div data-testid="token-display"><code data-testid="api-token">{user.token}</code></div>}
      <form action={generateApiTokenAction}><button className="button" data-testid="generate-token-button" type="submit">{user.token ? "Regenerate token" : "Generate token"}</button></form>
    </section>
  </section>;
}
