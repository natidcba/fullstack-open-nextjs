import { desc, eq, ilike, sql } from "drizzle-orm";
import { getDb } from "../db";
import { blogs } from "../db/schema";

export async function getBlogs(filter = "") {
  const db = getDb();
  const query = db.select().from(blogs);
  return filter
    ? await query.where(ilike(blogs.title, `%${filter}%`)).orderBy(desc(blogs.likes))
    : await query.orderBy(desc(blogs.likes));
}

export async function getBlog(id) {
  const [blog] = await getDb().select().from(blogs).where(eq(blogs.id, Number(id))).limit(1);
  return blog ?? null;
}

export async function addBlog({ title, author, url, userId = null }) {
  const [blog] = await getDb().insert(blogs).values({ title, author, url, userId }).returning();
  return blog;
}

export async function likeBlog(id) {
  const [blog] = await getDb().update(blogs)
    .set({ likes: sql`${blogs.likes} + 1` })
    .where(eq(blogs.id, Number(id)))
    .returning();
  return blog ?? null;
}
