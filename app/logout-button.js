"use client";
import { signOut } from "next-auth/react";

export default function LogoutButton() {
  return <button className="nav-button" type="button" onClick={() => signOut({ callbackUrl: "/blogs" })}>Log out</button>;
}
