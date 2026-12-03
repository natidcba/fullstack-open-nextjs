import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { getDb } from "../../../db";
import { users } from "../../../db/schema";

export default async function UserPage({ params }) {
  const { username } = await params;
  const user = await getDb().query.users.findFirst({
    where: eq(users.username, username),
    with: { blogs: true },
  });
  if (!user) notFound();

  return <section>
    <div className="page-heading"><p className="eyebrow">CONTRIBUTOR</p><h1>{user.name}</h1><p className="muted">@{user.username}</p></div>
    <h2>Blogs added by {user.name}</h2>
    {user.blogs.length === 0 ? <p className="empty-state">This user has not added any blogs yet.</p> :
      <ul className="blog-list">{user.blogs.map((blog) => <li className="blog-card" key={blog.id}>
        <h3><Link href={`/blogs/${blog.id}`}>{blog.title}</Link></h3><p className="muted">By {blog.author} · {blog.likes} likes</p>
      </li>)}</ul>}
  </section>;
}
