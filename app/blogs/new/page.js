import BlogForm from "./blog-form";
export const metadata = { title: "New blog | Blogspace" };
export default function NewBlogPage() {
  return <section className="form-panel"><p className="eyebrow">CONTRIBUTE</p><h1>Add a new blog</h1><BlogForm /></section>;
}
