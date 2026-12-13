const { mongoose } = require("../db/connectDb");

const BLOG_STATUSES = ["draft", "published"];

const blogPostSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 200 },
    slug: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 200,
      match: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    },
    excerpt: { type: String, trim: true, default: "", maxlength: 500 },
    /** Markdown body */
    content: { type: String, default: "", maxlength: 200000 },
    coverImageUrl: { type: String, trim: true, default: "", maxlength: 2000 },
    category: { type: String, trim: true, default: "", maxlength: 100 },
    tags: { type: [String], default: [] },
    authorName: { type: String, trim: true, default: "", maxlength: 200 },
    status: { type: String, enum: BLOG_STATUSES, default: "draft" },
    publishedAt: { type: Date, default: null },
    seoTitle: { type: String, trim: true, default: "", maxlength: 200 },
    seoDescription: { type: String, trim: true, default: "", maxlength: 500 },
    views: { type: Number, default: 0, min: 0 },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
    updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", default: null },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "blog_posts",
  }
);

blogPostSchema.index({ slug: 1 }, { unique: true });
blogPostSchema.index({ status: 1, publishedAt: -1 });

const BlogPost = mongoose.models.BlogPost || mongoose.model("BlogPost", blogPostSchema);

module.exports = BlogPost;
module.exports.BLOG_STATUSES = BLOG_STATUSES;
