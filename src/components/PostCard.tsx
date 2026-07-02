import Link from "next/link";
import GradientTile from "./GradientTile";
import type { Post } from "@/data/blog";

export default function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-navy/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <GradientTile gradient={post.gradient} className="h-40 w-full" label={post.tag} />
      <div className="flex flex-1 flex-col gap-2 p-6">
        <span className="text-xs font-semibold uppercase tracking-wide text-navy/50">
          {new Date(post.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
        <h3 className="font-display text-lg font-bold text-navy group-hover:text-magenta">
          {post.title}
        </h3>
        <p className="flex-1 text-sm text-navy/70">{post.excerpt}</p>
        <span className="text-sm font-semibold text-orange">Read more &rarr;</span>
      </div>
    </Link>
  );
}
