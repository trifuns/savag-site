import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TopdonArticle from "@/components/topdon/TopdonArticle";
import { getAllPosts, getPostBySlug } from "@/lib/topdon";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = getPostBySlug((await params).slug, "sr");
  if (!post) return {};
  return {
    title: `${post.title} — Auto Servis Savić`,
    description: post.excerpt,
    alternates: { languages: { en: `/en/topdon-master/${post.slug}/` } },
    openGraph: { title: post.title, description: post.excerpt, images: post.cover ? [post.cover] : undefined, type: "article" },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPostBySlug((await params).slug, "sr");
  if (!post) notFound();
  return <TopdonArticle post={post} lang="sr" />;
}
