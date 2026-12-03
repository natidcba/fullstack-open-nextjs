import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "../lib/auth";
import LogoutButton from "./logout-button";
import { NotificationProvider } from "../components/notification-provider";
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
        <header className="site-header bg-white border-b border-slate-200">
          <nav className="navigation mx-auto flex items-center justify-between gap-6" aria-label="Main navigation">
            <Link className="brand" href="/">Blogspace</Link>
            <div className="nav-links flex items-center gap-6">
              <Link href="/">home</Link><Link href="/blogs">blogs</Link><Link href="/users">users</Link>
              {session?.user ? <><Link href="/me">me</Link><LogoutButton /></> : <><Link href="/login">login</Link><Link href="/register">register</Link></>}
            </div>
          </nav>
        </header>
        <NotificationProvider initialMessage={session?.user ? `Signed in as ${session.user.name}.` : ""}><main className="container">{children}</main></NotificationProvider>
        <footer className="site-footer"><p>Full Stack Open · Next.js exercises</p></footer>
      </body>
    </html>
  );
}
