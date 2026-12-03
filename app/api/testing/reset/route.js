import { NextResponse } from "next/server";
import { getDb } from "../../../../db";
import { blogs, readingList, users } from "../../../../db/schema";

export async function DELETE() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    );
  }

  // Delete child records first so foreign-key constraints are respected.
  const db = getDb();
  await db.delete(readingList);
  await db.delete(blogs);
  await db.delete(users);

  return NextResponse.json({ message: "Database reset" });
}
