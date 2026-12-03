import { notFound } from "next/navigation";
import { and, eq } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { getBlog } from "../../../lib/blogs";
import { authOptions } from "../../../lib/auth";
import { getDb } from "../../../db";
import { readingList } from "../../../db/schema";
import { likeBlogAction } from "../actions";
import { addToReadingListAction } from "../../reading-actions";

export default async function BlogPage({ params }) {
  const { id } = await params;
  const blog = await getBlog(id);
  if (!blog) notFound();
  const session = await getServerSession(authOptions);
  let alreadySaved = false;
  if (session?.user?.id) {
    const [entry] = await getDb().select().from(readingList).where(and(eq(readingList.userId, Number(session.user.id)), eq(readingList.blogId, blog.id))).limit(1);
    alreadySaved = Boolean(entry);
  }
  return <article className="detail-panel rounded-2xl border border-slate-200 bg-white p-8" data-testid="blog-detail">
    <p className="eyebrow">BLOG DETAILS</p><h1 data-testid="blog-title">{blog.title}</h1>
    <p className="muted" data-testid="blog-author">By {blog.author}</p>
    <p><a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a></p>
    <p className="likes detail-likes">{blog.likes} likes</p>
    <form action={likeBlogAction}><input type="hidden" name="id" value={blog.id} /><button className="button" type="submit">Like this blog</button></form>
    {session?.user && !alreadySaved && <form action={addToReadingListAction} className="inline-form"><input type="hidden" name="blogId" value={blog.id} /><button className="button secondary-button" data-testid="add-to-reading-list-button" type="submit">Add to reading list</button></form>}
    {alreadySaved && <p className="form-success">This blog is in your reading list.</p>}
    <p><a href="/blogs">← Back to blogs</a></p>
  </article>;
}
