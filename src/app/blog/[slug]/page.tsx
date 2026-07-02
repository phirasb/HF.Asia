import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/Container";
import GradientTile from "@/components/GradientTile";
import { posts } from "@/data/blog";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  return { title: post ? post.title : "Blog Post", description: post?.excerpt };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <GradientTile gradient={post.gradient} className="h-56 w-full sm:h-72" label={post.tag} />
      <Container className="max-w-3xl py-12">
        <Link href="/blog" className="text-sm font-semibold text-magenta">
          &larr; Back to blog
        </Link>
        <span className="mt-6 block text-xs font-semibold uppercase tracking-wide text-navy/50">
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}{" "}
          &middot; {post.author}
        </span>
        <h1 className="mt-2 font-display text-3xl font-bold text-navy sm:text-4xl">{post.title}</h1>
        <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-navy/80">
          {post.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </Container>
    </>
  );
}
