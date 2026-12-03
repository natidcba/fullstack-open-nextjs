import { createBlogAction } from "../actions";

export const metadata = { title: "New blog | Blogspace" };

export default function NewBlogPage() {
  return (
    <section className="form-panel">
      <p className="eyebrow">CONTRIBUTE</p>
      <h1>Add a new blog</h1>
      <form action={createBlogAction} className="blog-form">
        <label htmlFor="title">Title</label>
        <input id="title" name="title" required />
        <label htmlFor="author">Author</label>
        <input id="author" name="author" required />
        <label htmlFor="url">URL</label>
        <input id="url" name="url" type="url" required />
        <button className="button" type="submit">Create blog</button>
      </form>
    </section>
  );
}
