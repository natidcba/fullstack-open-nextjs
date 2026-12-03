"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addBlog, likeBlog } from "../../lib/blogs";

export async function createBlogAction(formData) {
  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const url = String(formData.get("url") ?? "").trim();

  if (!title || !author || !url) {
    throw new Error("Title, author, and URL are required.");
  }

  addBlog({ title, author, url });
  revalidatePath("/blogs");
  redirect("/blogs");
}

export async function likeBlogAction(formData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  likeBlog(id);
  revalidatePath("/blogs");
  revalidatePath(`/blogs/${id}`);
}
