"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../../lib/auth";
import { addBlog, likeBlog } from "../../lib/blogs";
import { getDb } from "../../db";
import { readingList } from "../../db/schema";

export async function createBlogAction(formData) {
  const title = String(formData.get("title") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim();
  const url = String(formData.get("url") ?? "").trim();
  if ([title, author, url].some((value) => value.length < 5)) throw new Error("Title, author, and URL must contain at least 5 characters.");
  const session = await getServerSession(authOptions);
  const userId = session?.user?.id ? Number(session.user.id) : null;
  const blog = await addBlog({ title, author, url, userId });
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
