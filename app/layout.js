import "./globals.css";

export const metadata = {
  title: "Blog List | Full Stack Open",
  description: "A simple blog application built with Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <nav className="navigation" aria-label="Main navigation">
            <a className="brand" href="/">Blogspace</a>
            <div className="nav-links">
              <a href="/">Home</a>
              <a href="/blogs">Blogs</a>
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
