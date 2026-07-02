import type { Metadata } from "next";
import Container from "@/components/Container";
import SectionHeading from "@/components/SectionHeading";
import PostCard from "@/components/PostCard";
import { posts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Site guides, gear advice, and course insights from Hike & Fly Asia.",
};

export default function BlogPage() {
  return (
    <section className="py-16">
      <Container>
        <SectionHeading
          eyebrow="Blog"
          title="Stories, guides & tips"
          description="Flying site guides, gear advice, and course insights from our team on the ground in Asia."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </Container>
    </section>
  );
}
