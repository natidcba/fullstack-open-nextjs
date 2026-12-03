"use client";
import { useActionState } from "react";
import { createBlogAction } from "../actions";

const initialState = { errors: {}, values: { title: "", author: "", url: "" } };

export default function BlogForm() {
  const [state, formAction] = useActionState(createBlogAction, initialState);
  return <form action={formAction} className="blog-form">
    <label htmlFor="title">Title</label>
    <input id="title" name="title" required minLength={5} defaultValue={state.values?.title ?? ""} />
    {state.errors?.title && <p className="form-error" role="alert">{state.errors.title}</p>}
    <label htmlFor="author">Author</label>
    <input id="author" name="author" required minLength={5} defaultValue={state.values?.author ?? ""} />
    {state.errors?.author && <p className="form-error" role="alert">{state.errors.author}</p>}
    <label htmlFor="url">URL</label>
    <input id="url" name="url" type="url" required minLength={5} defaultValue={state.values?.url ?? ""} />
    {state.errors?.url && <p className="form-error" role="alert">{state.errors.url}</p>}
    <button className="button" data-testid="create-blog-button" type="submit">Create</button>
  </form>;
}
