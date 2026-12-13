import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/ui/PageHero";
import CtaBanner from "@/components/ui/CtaBanner";
import { BLOG_REVALIDATE_SECONDS, formatBlogDate, getPublishedPosts, resolveBlogImage } from "@/lib/blog";

export const revalidate = BLOG_REVALIDATE_SECONDS;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Articles from Aj Technology on SaaS, automation, IoT and running a modern business — product updates, guides and lessons from building.",
  alternates: { canonical: "/blog" },
  openGraph: { title: "Blog | Aj Technology", url: "/blog", type: "website" },
};

type Props = { searchParams: { page?: string; tag?: string; category?: string } };

export default async function BlogIndexPage({ searchParams }: Props) {
  const page = Math.max(1, Number(searchParams.page) || 1);
  const tag = searchParams.tag?.trim() || undefined;
  const category = searchParams.category?.trim() || undefined;
  const { data: posts, pagination } = await getPublishedPosts({ page, limit: 12, tag, category });

  const filterLabel = tag ? `#${tag}` : category;
  const pageHref = (p: number) => {
    const q = new URLSearchParams();
    if (p > 1) q.set("page", String(p));
    if (tag) q.set("tag", tag);
    if (category) q.set("category", category);
    const s = q.toString();
    return s ? `/blog?${s}` : "/blog";
  };

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow="Blog"
          title={<>Notes from <span className="text-gradient">building</span></>}
          subtitle="Product updates, how-to guides and lessons from shipping SaaS and IoT products."
        />

        <section className="container-x pb-24">
          {filterLabel ? (
            <p className="mb-8 text-sm text-muted">
              Showing posts in <span className="font-semibold text-fg">{filterLabel}</span> ·{" "}
              <Link href="/blog" className="underline hover:text-fg">Clear filter</Link>
            </p>
          ) : null}

          {posts.length === 0 ? (
            <div className="card mx-auto max-w-xl p-10 text-center">
              <p className="h-card">No posts yet</p>
              <p className="mt-2 text-muted">New articles are on the way. Check back soon.</p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link key={post._id} href={`/blog/${post.slug}`} className="group card card-hover flex flex-col overflow-hidden">
                  {post.coverImageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element -- cover images are arbitrary admin URLs
                    <img src={resolveBlogImage(post.coverImageUrl)} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
                  ) : (
                    <div className="aspect-[16/9] w-full bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30" aria-hidden />
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    {post.category ? (
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">{post.category}</p>
                    ) : null}
                    <h2 className="mt-2 font-display text-xl font-bold tracking-tight text-fg group-hover:underline">
                      {post.title}
                    </h2>
                    {post.excerpt ? <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{post.excerpt}</p> : <div className="flex-1" />}
                    <p className="mt-5 text-xs text-muted">
                      {formatBlogDate(post.publishedAt)}
                      {post.authorName ? ` · ${post.authorName}` : ""}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {pagination.totalPages > 1 ? (
            <nav aria-label="Blog pages" className="mt-12 flex items-center justify-center gap-3 text-sm">
              {page > 1 ? <Link href={pageHref(page - 1)} className="btn-ghost px-4 py-2">← Newer</Link> : null}
              <span className="text-muted">Page {page} of {pagination.totalPages}</span>
              {page < pagination.totalPages ? <Link href={pageHref(page + 1)} className="btn-ghost px-4 py-2">Older →</Link> : null}
            </nav>
          ) : null}
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
