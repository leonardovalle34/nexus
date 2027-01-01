import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { posts } from "./data/posts";
import { formatDate } from "./formatDate";

const description =
  "Vendas, atendimento, dados e automação explicados para quem toca a empresa.";

export const metadata: Metadata = {
  title: "Blog | Nexus Tecnologia",
  description,
  alternates: { canonical: "https://nexustecnologia.online/blog" },
  openGraph: {
    title: "Blog | Nexus Tecnologia",
    description,
    url: "https://nexustecnologia.online/blog",
    images: ["/og-image.png"],
  },
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <Navbar />
      <main id="conteudo" className="wrap blog">
        <h1>Blog</h1>
        <p className="lead">{description}</p>
        <ul className="post-list">
          {sorted.map((post) => (
            <li key={post.slug}>
              <Link href={`/blog/${post.slug}`}>
                <span className="post-meta">{formatDate(post.date)}</span>
                <div>
                  <h2>{post.title}</h2>
                  <p>{post.description}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </>
  );
}
