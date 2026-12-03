"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { getDb } from "../../db";
import { readingList } from "../../db/schema";
import { authOptions } from "../../lib/auth";
import { addBlog, likeBlog } from "../../lib/blogs";

export async function createBlogAction(previousState, formData) {
  const values = {
    title: String(formData.get("title") ?? "").trim(),
    author: String(formData.get("author") ?? "").trim(),
    url: String(formData.get("url") ?? "").trim(),
  };
  const errors = {};
  for (const field of ["title", "author", "url"]) {
    if (values[field].length < 5) errors[field] = "Must contain at least 5 characters.";
  }
  if (Object.keys(errors).length) return { errors, values };

  const session = await getServerSession(authOptions);
  const userId = session?.user?.id ? Number(session.user.id) : null;
  const blog = await addBlog({ ...values, userId });
  if (userId) {
    await getDb().insert(readingList).values({ userId, blogId: blog.id }).onConflictDoNothing();
    revalidatePath("/me");
  }
  revalidatePath("/blogs");
  redirect("/blogs");
}

export async function likeBlogAction(formData) {
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await likeBlog(id);
  revalidatePath("/blogs");
  revalidatePath(`/blogs/${id}`);
}
