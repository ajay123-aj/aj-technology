import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/ui/CtaBanner";
import BlogViewTracker from "@/components/BlogViewTracker";
import {
  BLOG_REVALIDATE_SECONDS,
  formatBlogDate,
  getPublishedPost,
  readingMinutes,
  resolveBlogImage,
} from "@/lib/blog";
import { getPublicSiteUrl } from "@/lib/publicSiteUrl";

export const revalidate = BLOG_REVALIDATE_SECONDS;

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPublishedPost(params.slug);
  if (!post) return { title: "Post not found" };
  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt || undefined;
  const url = `/blog/${post.slug}`;
  // Social networks don't render SVG link previews; for SVG banners fall back to the site's default OG image.
  const cover = resolveBlogImage(post.coverImageUrl);
  const shareable = cover && !/\.svg(\?|$)/i.test(cover);
  const images = shareable ? [{ url: cover }] : undefined;
  return {
    title,
    description,
    keywords: post.tags.length ? post.tags : undefined,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
      authors: post.authorName ? [post.authorName] : undefined,
      tags: post.tags,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: images?.map((i) => i.url) },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPublishedPost(params.slug);
  if (!post) notFound();

  // Content is authored by trusted admins in the dashboard.
  const html = marked.parse(post.content ?? "", { async: false }) as string;
  const base = getPublicSiteUrl();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.seoDescription || post.excerpt,
        image: resolveBlogImage(post.coverImageUrl) || undefined,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: post.authorName ? { "@type": "Person", name: post.authorName } : { "@id": `${base}/#organization` },
        publisher: { "@id": `${base}/#organization` },
        mainEntityOfPage: `${base}/blog/${post.slug}`,
        keywords: post.tags.join(", ") || undefined,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: base },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${base}/blog` },
          { "@type": "ListItem", position: 3, name: post.title, item: `${base}/blog/${post.slug}` },
        ],
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <BlogViewTracker slug={post.slug} />
      <Navbar />
      <main>
        <article className="container-x pt-32 pb-20 sm:pt-40">
          <header className="mx-auto max-w-3xl">
            <nav aria-label="Breadcrumb" className="mb-6 text-sm text-muted">
              <Link href="/" className="hover:text-fg">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/blog" className="hover:text-fg">Blog</Link>
            </nav>
            {post.category ? (
              <Link
                href={`/blog?category=${encodeURIComponent(post.category)}`}
                className="text-xs font-semibold uppercase tracking-[0.16em] text-muted hover:text-fg"
              >
                {post.category}
              </Link>
            ) : null}
            <h1 className="h-display mt-3 !text-4xl sm:!text-5xl">{post.title}</h1>
            {post.excerpt ? <p className="lead mt-5">{post.excerpt}</p> : null}
            <p className="mt-6 text-sm text-muted">
              {[post.authorName, formatBlogDate(post.publishedAt), `${readingMinutes(post.content)} min read`]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </header>

          {post.coverImageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element -- cover images are arbitrary admin URLs
            <img
              src={resolveBlogImage(post.coverImageUrl)}
              alt=""
              className="mx-auto mt-10 aspect-[16/9] w-full max-w-4xl rounded-2xl border border-fg/10 object-cover"
            />
          ) : null}

          <div className="blog-prose mx-auto mt-12 max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} />

          {post.tags.length ? (
            <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap gap-2">
              {post.tags.map((t) => (
                <li key={t}>
                  <Link href={`/blog?tag=${encodeURIComponent(t)}`} className="chip">#{t}</Link>
                </li>
              ))}
            </ul>
          ) : null}

          <div className="mx-auto mt-12 max-w-3xl">
            <Link href="/blog" className="btn-ghost px-5 py-2.5">← All posts</Link>
          </div>
        </article>
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
