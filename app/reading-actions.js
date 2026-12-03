"use server";
import { randomUUID } from "crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq, and } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/auth";
import { getDb } from "../db";
import { readingList, users } from "../db/schema";

async function currentUser() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  return Number(session.user.id);
}

export async function addToReadingListAction(formData) {
  const userId = await currentUser();
  const blogId = Number(formData.get("blogId"));
  if (!Number.isInteger(blogId) || blogId < 1) return;
  await getDb().insert(readingList).values({ userId, blogId }).onConflictDoNothing();
  revalidatePath("/me");
  revalidatePath(`/blogs/${blogId}`);
}

export async function markAsReadAction(formData) {
  const userId = await currentUser();
  const id = Number(formData.get("id"));
  if (!Number.isInteger(id) || id < 1) return;
  await getDb().update(readingList).set({ read: true })
    .where(and(eq(readingList.id, id), eq(readingList.userId, userId)));
  revalidatePath("/me");
}

export async function generateApiTokenAction() {
  const userId = await currentUser();
  await getDb().update(users).set({ token: randomUUID() }).where(eq(users.id, userId));
  revalidatePath("/me");
}
