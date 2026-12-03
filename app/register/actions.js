"use server";
import { hash } from "bcryptjs";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { getDb } from "../../db";
import { users } from "../../db/schema";

export async function registerAction(previousState, formData) {
  const values = {
    username: String(formData.get("username") ?? "").trim(),
    name: String(formData.get("name") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
    passwordConfirm: String(formData.get("passwordConfirm") ?? ""),
  };
  const errors = {};
  if (values.username.length < 4) errors.username = "Username must contain at least 4 characters.";
  if (values.password.length < 4) errors.password = "Password must contain at least 4 characters.";
  if (values.password !== values.passwordConfirm) errors.passwordConfirm = "Passwords do not match.";
  if (!values.name) errors.name = "Name is required.";
  if (Object.keys(errors).length) {
    return { errors, values: { username: values.username, name: values.name } };
  }

  const db = getDb();
  const [existing] = await db.select({ id: users.id }).from(users).where(eq(users.username, values.username)).limit(1);
  if (existing) {
    return { errors: { username: "That username is already taken." }, values: { username: values.username, name: values.name } };
  }
  await db.insert(users).values({
    username: values.username,
    name: values.name,
    passwordHash: await hash(values.password, 10),
  });
  redirect("/login");
}
