"use client";
import { useState } from "react";
import { createBlogAction } from "../actions";

export default function BlogForm() {
  const [errors, setErrors] = useState({});
  function validate(event) {
    const data = new FormData(event.currentTarget);
    const next = {};
    for (const field of ["title", "author", "url"]) {
      if (String(data.get(field) ?? "").trim().length < 5) next[field] = "Please enter at least 5 characters.";
    }
    setErrors(next);
    if (Object.keys(next).length) event.preventDefault();
  }
  return <form action={createBlogAction} onSubmit={validate} className="blog-form">
    <label htmlFor="title">Title</label><input id="title" name="title" required />
    {errors.title && <p className="form-error" role="alert">{errors.title}</p>}
    <label htmlFor="author">Author</label><input id="author" name="author" required />
    {errors.author && <p className="form-error" role="alert">{errors.author}</p>}
    <label htmlFor="url">URL</label><input id="url" name="url" type="url" required />
    {errors.url && <p className="form-error" role="alert">{errors.url}</p>}
    <button className="button" data-testid="create-blog-button" type="submit">Create</button>
  </form>;
}
