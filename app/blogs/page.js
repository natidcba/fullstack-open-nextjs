import Link from "next/link";
import { getBlogs } from "../../lib/blogs";

export const metadata = { title: "Blogs | Blogspace" };

export default function BlogsPage({ searchParams }) {
  const filter = String(searchParams?.filter ?? "").trim();
  const blogs = getBlogs()
    .filter((blog) => blog.title.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => b.likes - a.likes);

  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">THE COLLECTION</p>
        <h1>Blog list</h1>
        <p className="muted">A collection of articles worth reading.</p>
        <div className="page-actions">
          <form action="/blogs" method="get" className="search-form">
            <input name="filter" defaultValue={filter} placeholder="Search by title" aria-label="Search blogs by title" />
            <button className="button" type="submit">Search</button>
            {filter && <Link href="/blogs">Clear</Link>}
          </form>
          <Link className="button" href="/blogs/new">Add a blog</Link>
        </div>
      </div>

      {blogs.length === 0 ? (
        <p className="empty-state">No blogs match “{filter}”.</p>
      ) : (
        <ul className="blog-list" data-testid="blogs-list">
          {blogs.map((blog) => (
            <li className="blog-card" key={blog.id}>
              <div className="blog-card-heading">
                <h2><Link href={`/blogs/${blog.id}`}>{blog.title}</Link></h2>
                <span className="likes">{blog.likes} likes</span>
              </div>
              <p className="muted">By {blog.author}</p>
              <Link href={`/blogs/${blog.id}`}>View blog details →</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
