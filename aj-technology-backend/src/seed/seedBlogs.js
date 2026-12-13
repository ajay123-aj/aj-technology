/**
 * Inserts the starter blog posts from ./blogPosts.js into MongoDB (collection blog_posts).
 *
 *   npm run seed:blogs              # insert posts whose slug doesn't exist yet (safe to re-run)
 *   npm run seed:blogs -- --draft   # insert them as drafts instead of published
 *
 * Existing posts (same slug) are never modified, so edits made in the admin are kept.
 * Uses MONGODB_URI from .env (or the environment).
 */
const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, "..", "..", ".env") });

const { connectDb, mongoose } = require("../db/connectDb");
const BlogPost = require("../models/BlogPost");
const { BLOG_POSTS, AUTHOR } = require("./blogPosts");

async function main() {
  const asDraft = process.argv.includes("--draft");
  await connectDb(process.env.MONGODB_URI);
  await BlogPost.init(); // make sure the unique slug index exists

  let inserted = 0;
  let skipped = 0;
  for (const post of BLOG_POSTS) {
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
    } else {
      skipped += 1;
      console.log(`  = ${post.slug} (already exists, left unchanged)`);
    }
  }

  console.log(`\n[seed:blogs] ${inserted} inserted, ${skipped} skipped (${BLOG_POSTS.length} total).`);
}

main()
  .catch((err) => {
    console.error("[seed:blogs] Failed:", err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
