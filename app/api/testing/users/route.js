import { NextResponse } from "next/server";
import { hash } from "bcryptjs";
import { getDb } from "../../../../db";
import { users } from "../../../../db/schema";

export async function POST(request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "This endpoint is not available in production" }, { status: 403 });
  }
  const body = await request.json();
  const username = String(body.username ?? "").trim();
  const name = String(body.name ?? "").trim();
  const password = String(body.password ?? "");
  if (!username || !name || !password) return NextResponse.json({ error: "username, name, and password are required" }, { status: 400 });
  const [user] = await getDb().insert(users).values({ username, name, passwordHash: await hash(password, 10) }).returning({ id: users.id, username: users.username, name: users.name });
  return NextResponse.json(user, { status: 201 });
}
