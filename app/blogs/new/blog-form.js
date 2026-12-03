"use client";
import { useEffect, useActionState } from "react";
import { createBlogAction } from "../actions";
import { useNotification } from "../../../components/notification-provider";

const initialState = { errors: {}, values: { title: "", author: "", url: "" } };

export default function BlogForm() {
  const [state, formAction] = useActionState(createBlogAction, initialState);
  const { notify } = useNotification();
  useEffect(() => {
    if (Object.keys(state.errors ?? {}).length) notify("Please correct the highlighted blog fields.");
  }, [state.errors, notify]);

  return <form action={formAction} className="blog-form grid gap-3">
    <label htmlFor="title">Title</label>
    <input id="title" name="title" required defaultValue={state.values?.title ?? ""} />
    {state.errors?.title && <p className="form-error" role="alert">{state.errors.title}</p>}
    <label htmlFor="author">Author</label>
    <input id="author" name="author" required defaultValue={state.values?.author ?? ""} />
    {state.errors?.author && <p className="form-error" role="alert">{state.errors.author}</p>}
    <label htmlFor="url">URL</label>
    <input id="url" name="url" type="url" required defaultValue={state.values?.url ?? ""} />
    {state.errors?.url && <p className="form-error" role="alert">{state.errors.url}</p>}
    <button className="button rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800" data-testid="create-blog-button" type="submit">Create</button>
  </form>;
}
