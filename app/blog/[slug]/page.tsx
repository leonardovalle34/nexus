import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WA_URL } from "@/lib/site";
import { posts, getPostBySlug } from "../data/posts";
import { formatDate } from "../formatDate";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} | Blog Nexus Tecnologia`,
    description: post.description,
    alternates: {
      canonical: `https://nexustecnologia.online/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://nexustecnologia.online/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      images: ["/og-image.png"],
    },
  };
}

export default function PostPage({ params }: Props) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main id="conteudo">
        <article className="wrap post">
          <Link href="/blog" className="text-link">
            Voltar ao blog
          </Link>
          <h1>{post.title}</h1>
          <p className="post-meta">
            {formatDate(post.date)}, leitura de {post.readingTime}
          </p>
          <div className="post-content">{post.content}</div>
          <div className="post-end">
            <p className="lead">
              Quer saber onde sua empresa perde tempo e dinheiro?
            </p>
            {post.produto && (
              <p className="muted">
                Este artigo tem a ver com{" "}
                <Link href={post.produto.href} className="text-link">
                  {post.produto.nome}
                </Link>
                .
              </p>
            )}
            <div className="actions">
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="button"
              >
                Falar no WhatsApp
              </a>
              <Link href="/#diagnostico" className="text-link">
                Pedir um diagnóstico gratuito
              </Link>
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
