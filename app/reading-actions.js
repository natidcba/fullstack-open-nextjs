"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, and } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/auth";
import { getDb } from "../db";
import { readingList } from "../db/schema";

async function currentUser() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  return Number(session.user.id);
}

export async function addToReadingListAction(formData) {
  const userId = await currentUser();
  const blogId = Number(formData.get("blogId"));
  if (!Number.isInteger(blogId)) return;
  await getDb().insert(readingList).values({ userId, blogId }).onConflictDoNothing();
  revalidatePath("/me");
  revalidatePath(`/blogs/${blogId}`);
}

export async function markAsReadAction(formData) {
  const userId = await currentUser();
  const id = Number(formData.get("id"));
  await getDb().update(readingList).set({ read: true })
    .where(and(eq(readingList.id, id), eq(readingList.userId, userId)));
  revalidatePath("/me");
}

export async function generateApiTokenAction() {
  const userId = await currentUser();
  const { randomUUID } = await import("crypto");
  const { users } = await import("../db/schema");
  await getDb().update(users).set({ token: randomUUID() }).where((await import("drizzle-orm")).eq(users.id, userId));
  revalidatePath("/me");
}
