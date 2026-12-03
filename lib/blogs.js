// Temporary in-memory storage for exercises 1–7. Exercise 8 replaces this with PostgreSQL.
let blogs = [
  { id: "1", title: "Getting started with Next.js", author: "Ada Lovelace", url: "https://nextjs.org/learn", likes: 12 },
  { id: "2", title: "Learning React one component at a time", author: "Linus Torvalds", url: "https://react.dev/learn", likes: 8 },
  { id: "3", title: "The joy of building for the web", author: "Margaret Hamilton", url: "https://developer.mozilla.org/en-US/docs/Learn", likes: 21 },
];

export function getBlogs() {
  return blogs.map((blog) => ({ ...blog }));
}

export function getBlog(id) {
  return blogs.find((blog) => blog.id === String(id)) ?? null;
}

export function addBlog({ title, author, url }) {
  const blog = { id: String(Date.now()), title, author, url, likes: 0 };
  blogs = [...blogs, blog];
  return blog;
}

export function likeBlog(id) {
  blogs = blogs.map((blog) =>
    blog.id === String(id) ? { ...blog, likes: blog.likes + 1 } : blog
  );
  return getBlog(id);
}
