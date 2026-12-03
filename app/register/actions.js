"use server";
import { hash } from "bcryptjs";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getDb } from "../../db";
import { users } from "../../db/schema";

export async function registerAction(formData) {
  const username = String(formData.get("username") ?? "").trim();
  const name = String(formData.get("name") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const passwordConfirm = String(formData.get("passwordConfirm") ?? "");
  if (username.length < 4 || password.length < 4 || !name) redirect("/register?error=validation");
  if (password !== passwordConfirm) redirect("/register?error=password");
  const db = getDb();
  const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.username, username)).limit(1);
  if (existing) redirect("/register?error=exists");
  await db.insert(users).values({ username, name, passwordHash: await hash(password, 10) });
  redirect("/login?registered=1");
}
