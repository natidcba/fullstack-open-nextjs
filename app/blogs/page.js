const blogs = [
  {
    id: 1,
    title: "Getting started with Next.js",
    author: "Ada Lovelace",
    url: "https://nextjs.org/learn",
    likes: 12,
  },
  {
    id: 2,
    title: "Learning React one component at a time",
    author: "Linus Torvalds",
    url: "https://react.dev/learn",
    likes: 8,
  },
  {
    id: 3,
    title: "The joy of building for the web",
    author: "Margaret Hamilton",
    url: "https://developer.mozilla.org/en-US/docs/Learn",
    likes: 21,
  },
];

export default function BlogsPage() {
  return (
    <section>
      <div className="page-heading">
        <p className="eyebrow">THE COLLECTION</p>
        <h1>Blog list</h1>
        <p className="muted">A collection of articles worth reading.</p>
      </div>

      <ul className="blog-list">
        {blogs.map((blog) => (
          <li className="blog-card" key={blog.id}>
            <div className="blog-card-heading">
              <h2>{blog.title}</h2>
              <span className="likes">{blog.likes} likes</span>
            </div>
            <p className="muted">By {blog.author}</p>
            <a href={blog.url} target="_blank" rel="noreferrer">
              Read article <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
