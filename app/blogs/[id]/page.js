import { notFound } from "next/navigation";
import { getBlog } from "../../../lib/blogs";
import { likeBlogAction } from "../actions";

export default function BlogPage({ params }) {
  const blog = getBlog(params.id);
  if (!blog) notFound();

  return (
    <article className="detail-panel">
      <p className="eyebrow">BLOG DETAILS</p>
      <h1>{blog.title}</h1>
      <p className="muted">By {blog.author}</p>
      <p><a href={blog.url} target="_blank" rel="noreferrer">{blog.url}</a></p>
      <p className="likes detail-likes">{blog.likes} likes</p>
      <form action={likeBlogAction}>
        <input type="hidden" name="id" value={blog.id} />
        <button className="button" type="submit">Like this blog</button>
      </form>
      <p><a href="/blogs">← Back to blogs</a></p>
    </article>
  );
}
