/**
 * Inserts the starter blog posts from ./blogPosts.js into MongoDB (collection blog_posts).
 *
 *   npm run seed:blogs              # insert posts whose slug doesn't exist yet (safe to re-run)
 *   npm run seed:blogs -- --draft   # insert them as drafts instead of published
 *
 * Existing posts (same slug) are never overwritten, so edits made in the admin are kept.
 * The only exception is the banner: a post with no cover, or still on an older starter banner
 * ("/blog/banners/<slug>.svg", "/uploads/blog-banners/<slug>.svg"), gets the current starter PNG and the
 * old starter file is deleted. A banner uploaded in the admin is never replaced.
 * Starter banners are copied from src/seed/banners/ into uploads/blog-banners/ (the admin upload folder).
 * Uses MONGODB_URI from .env (or the environment).
 */
const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, "..", "..", ".env") });

const { connectDb, mongoose } = require("../db/connectDb");
const BlogPost = require("../models/BlogPost");
const { BLOG_POSTS, AUTHOR } = require("./blogPosts");
const { BLOG_BANNER_DIR, ensureUploadDirs, removeBannerIfUnused } = require("../utils/uploads");

/** Copies the starter banner into the uploads folder if it isn't there yet. */
function installStarterBanner(slug) {
  const src = path.join(__dirname, "banners", `${slug}.png`);
  const dest = path.join(BLOG_BANNER_DIR, `${slug}.png`);
  if (!fs.existsSync(src)) return false;
  if (!fs.existsSync(dest)) fs.copyFileSync(src, dest);
  return true;
}

async function main() {
  const asDraft = process.argv.includes("--draft");
  await connectDb(process.env.MONGODB_URI);
  await BlogPost.init(); // make sure the unique slug index exists
  ensureUploadDirs();

  let inserted = 0;
  let skipped = 0;
  let covers = 0;
  for (const post of BLOG_POSTS) {
    if (!installStarterBanner(post.slug)) {
      console.warn(`  ! missing src/seed/banners/${post.slug}.png — run npm run banners:generate`);
    }
    const doc = {
      authorName: AUTHOR,
      ...post,
      status: asDraft ? "draft" : "published",
      publishedAt: asDraft ? null : post.publishedAt,
    };
    // eslint-disable-next-line no-await-in-loop
    const res = await BlogPost.updateOne({ slug: post.slug }, { $setOnInsert: doc }, { upsert: true });
    if (res.upsertedCount) {
      inserted += 1;
      console.log(`  + ${post.slug}`);
      continue;
    }
    // Existing post: set the starter banner only when it has no cover or an older starter banner
    // (never replace an image uploaded in the admin).
    const olderStarters = [`/blog/banners/${post.slug}.svg`, `/uploads/blog-banners/${post.slug}.svg`];
    // eslint-disable-next-line no-await-in-loop
    const existing = await BlogPost.findOne({ slug: post.slug }, "coverImageUrl").lean();
    const current = existing?.coverImageUrl || "";
    // eslint-disable-next-line no-await-in-loop
    const cover = await BlogPost.updateOne(
      {
        slug: post.slug,
        $or: [
          { coverImageUrl: "" },
          { coverImageUrl: null },
          { coverImageUrl: { $exists: false } },
          { coverImageUrl: { $in: olderStarters } },
        ],
      },
      { $set: { coverImageUrl: post.coverImageUrl } }
    );
    if (cover.modifiedCount) {
      // eslint-disable-next-line no-await-in-loop
      if (current) await removeBannerIfUnused(BlogPost, current);
      covers += 1;
      console.log(`  ~ ${post.slug} (banner set to ${post.coverImageUrl})`);
    } else {
      skipped += 1;
      console.log(`  = ${post.slug} (already exists, left unchanged)`);
    }
  }

  console.log(
    `\n[seed:blogs] ${inserted} inserted, ${covers} banners added, ${skipped} unchanged (${BLOG_POSTS.length} total).`
  );
}

main()
  .catch((err) => {
    console.error("[seed:blogs] Failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
