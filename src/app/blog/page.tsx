import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { getBlogPosts } from "@/lib/sanity/queries";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import type { BlogPost } from "@/types";

export const metadata: Metadata = {
  title: "Blog",
  description: "Technical articles on AI engineering, local LLMs, and backend system scaling.",
};

export default async function BlogIndexPage() {
  const posts: BlogPost[] = await getBlogPosts();

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <Container className="max-w-4xl">
        <header className="mb-14">
          <Badge variant="accent" className="mb-4 text-xs uppercase tracking-wider">
            Technical Journal
          </Badge>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl bg-gradient-to-b from-foreground via-foreground to-foreground/75 bg-clip-text text-transparent">
            Engineering Insights
          </h1>
          <p className="mt-3 text-lg text-muted-foreground leading-relaxed">
            Deep dives, patterns, and lessons learned building production AI applications and distributed backends.
          </p>
        </header>

        {posts.length === 0 ? (
          <div className="text-center py-16 rounded-xl border border-border bg-card/40">
            <p className="text-muted-foreground">No articles published yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid gap-8">
            {posts.map((post) => (
              <article
                key={post.id || post.slug}
                className="group relative border border-border/60 bg-card/30 rounded-xl p-6 transition-all duration-300 hover:border-accent/30 hover:bg-card/50"
              >
                <div className="flex flex-col gap-3">
                  {/* Meta */}
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {post.publishedAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readingTime} min read
                    </span>
                  </div>

                  {/* Title */}
                  <h2 className="text-xl font-bold tracking-tight sm:text-2xl group-hover:text-accent transition-colors">
                    <Link href={`/blog/${post.slug}`} className="focus:outline-none">
                      <span className="absolute inset-0" aria-hidden="true" />
                      {post.title}
                    </Link>
                  </h2>

                  {/* Excerpt */}
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>

                  {/* Bottom details */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {post.categories.map((cat) => (
                        <Badge key={cat} variant="secondary" className="text-[10px]">
                          {cat}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-xs font-semibold text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                      Read Article
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
