import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getBlogPosts } from "@/lib/sanity/queries";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import type { BlogPost } from "@/types";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.slug === slug);

  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const posts: BlogPost[] = await getBlogPosts();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <Container className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Article Not Found</h1>
          <p className="mt-2 text-muted-foreground">This post doesn&apos;t exist or has been removed.</p>
          <Button asChild className="mt-6" variant="accent">
            <Link href="/blog">
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Link>
          </Button>
        </div>
      </Container>
    );
  }

  // Fallback body contents for local static articles
  const fallbackBody: Record<string, string> = {
    "lessons-production-government-rag": `
      <h3>Introduction</h3>
      <p>Building Retrieval-Augmented Generation (RAG) systems in enterprise settings is complex. Deploying them within air-gapped government environments is even more difficult. This article documents key lessons learned from architecting a pipeline to ingest and parse over 80,000 sensitive records.</p>
      
      <h3>1. The Reality of Document Formats</h3>
      <p>While mock datasets are composed of clean markdown, real-world data contains multi-column layouts, low-resolution scanned PDFs, and complex images. Using raw text extraction libraries often leads to broken context flows. We resolved this by building a hybrid pipeline combining PaddleOCR for scans and layout detection algorithms to preserve table structures.</p>
      
      <h3>2. Local Inference Scaling</h3>
      <p>Data sovereignty constraints prohibited external cloud APIs. We compiled self-hosted vLLM compatible model servers on local GPU grids. Ensuring thread pooling, caching, and celery worker tasks kept inference latency at a minimum under load.</p>
    `,
    "mcp-powerbi-live-schemas": `
      <h3>Introduction</h3>
      <p>Anthropic's Model Context Protocol (MCP) spec establishes a standard interface to connect language models with custom tools. This piece explores how we built a conversational workspace assistant executing secure database queries.</p>
      
      <h3>1. Tool Architectures and intent routing</h3>
      <p>Business queries range from structural schema inquiries to mathematical analytical questions. Using LangGraph, we mapped user query parameters to tool states. We populated local metadata tables containing unique filter values to give models sufficient context without layout overflows.</p>
    `,
    "peft-lora-qlora-extraction": `
      <h3>Introduction</h3>
      <p>Fine-tuning is highly effective for syntax formatting challenges. Using QLoRA quantizations, we adapted open models to produce reliable schema-compliant JSON representations.</p>
      
      <h3>1. Parameter configurations</h3>
      <p>Using Hugging Face PEFT, we targeted key weight indices. Maintaining low learning rates during instruct phases prevented model forgetting, resulting in stable, low-latency formatting execution.</p>
    `,
  };

  const articleContent = fallbackBody[post.slug] || `
    <p>This is a dynamically loaded placeholder article content. In production settings, this content is compiled from Sanity's Portable Text blocks directly into rich elements.</p>
  `;

  return (
    <article className="pt-28 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": post.title,
            "datePublished": post.publishedAt,
            "description": post.excerpt,
            "author": {
              "@type": "Person",
              "name": "Harsh Verma",
            },
          }),
        }}
      />
      <Container className="max-w-3xl">
        <Link
          href="/blog"
          className="group mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          Back to Journal
        </Link>

        <header className="mb-10">
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.categories.map((cat) => (
              <Badge key={cat} variant="accent" className="text-xs uppercase tracking-wider">
                {cat}
              </Badge>
            ))}
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl leading-tight">
            {post.title}
          </h1>

          <div className="flex items-center gap-6 mt-6 text-sm text-muted-foreground border-b border-border/50 pb-6">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {post.publishedAt}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readingTime} min read
            </span>
          </div>
        </header>

        {/* Dynamic HTML Content */}
        <div
          className="prose prose-invert max-w-none leading-relaxed text-muted-foreground prose-headings:text-foreground prose-h3:text-lg prose-h3:font-bold prose-h3:mt-8 prose-h3:mb-3 prose-p:mb-5 prose-p:text-base prose-strong:text-foreground"
          dangerouslySetInnerHTML={{ __html: articleContent }}
        />

        {/* Footer CTA */}
        <div className="mt-16 rounded-xl border border-border bg-card/50 p-8 text-center">
          <h3 className="text-lg font-semibold">Interested in these engineering insights?</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Let&apos;s discuss scaling AI architectures for your workspace.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Button asChild variant="accent">
              <Link href="/#contact">Get in Touch</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/blog">More Articles</Link>
            </Button>
          </div>
        </div>
      </Container>
    </article>
  );
}
