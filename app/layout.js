import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/auth";
import LogoutButton from "./logout-button";
import "./globals.css";

export const metadata = {
  title: "Blog List | Full Stack Open",
  description: "A blog application built with Next.js for Full Stack Open.",
};

export default async function RootLayout({ children }) {
  const session = await getServerSession(authOptions);
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="navigation" aria-label="Main navigation">
            <Link className="brand" href="/">Blogspace</Link>
            <div className="nav-links">
              <Link href="/">home</Link><Link href="/blogs">blogs</Link><Link href="/users">users</Link>
              {session?.user ? <><Link href="/me">me</Link><LogoutButton /></> : <><Link href="/login">login</Link><Link href="/register">register</Link></>}
            </div>
          </nav>
        </header>
        {session?.user && <div className="notification" data-testid="notification">You are signed in as {session.user.name}.</div>}<main className="container">{children}</main>
        <footer className="site-footer"><p>Full Stack Open · Next.js exercises</p></footer>
      </body>
    </html>
  );
}
