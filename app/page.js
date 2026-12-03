import HomeContent from "../content/home.mdx";

export const metadata = { title: "Blogspace | Full Stack Open" };

export default function HomePage() {
  return <section className="hero mdx-content"><p className="eyebrow">FULL STACK OPEN · NEXT.JS</p><HomeContent /></section>;
}
