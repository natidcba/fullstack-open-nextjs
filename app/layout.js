import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Blog List | Full Stack Open",
  description: "A blog application built with Next.js for Full Stack Open.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="navigation" aria-label="Main navigation">
            <Link className="brand" href="/">Blogspace</Link>
            <div className="nav-links">
              <Link href="/">Home</Link>
              <Link href="/blogs">Blogs</Link>
              <Link href="/users">Users</Link>
            </div>
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <p>Full Stack Open · Next.js exercises</p>
        </footer>
      </body>
    </html>
  );
}
