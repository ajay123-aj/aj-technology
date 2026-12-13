---
name: add-crud-module
description: Add a new database-backed resource (e.g. testimonials, FAQs, jobs, case studies) with full create/read/update/delete across the AJ Technology backend (Mongoose + Express), admin dashboard (Next 16) and optionally the public website (Next 14). Use when the user asks to "add X management", "manage X from admin", "store X in the database", or build CRUD for a new entity.
---

# Add a CRUD module end to end

The blog module is the reference implementation. Copy its shape and rename things; don't invent a new pattern.

| Layer | Reference file |
| --- | --- |
| Model | `aj-technology-backend/src/models/BlogPost.js` |
| Routes | `aj-technology-backend/src/routes/blogs.js` |
| Mount | `aj-technology-backend/src/routes/ajWeb.js` (`router.use("/blogs", …)`) |
| Search/sort | `aj-technology-backend/src/utils/listQuery.js` (`blogListFilter`, `BLOG_SORT_FIELDS`) |
| Swagger | `aj-technology-backend/src/docs/openapiSpec.js` (`blogPaths`, `BlogPost` schemas, tag) |
| Admin types | `aj-technology-admin/src/lib/types/blog.ts` |
| Admin API | `aj-technology-admin/src/lib/api/blogs.ts` |
| Admin sort consts | `aj-technology-admin/src/lib/constants/list-query.ts` (`BLOG_SORT_FIELDS`, labels) |
| Admin list page | `aj-technology-admin/src/app/(dashboard)/aj-web/blogs/page.tsx` |
| Admin create/edit | `…/blogs/new/page.tsx`, `…/blogs/[id]/page.tsx`, `src/components/blog-editor.tsx` |
| Admin nav | `aj-technology-admin/src/components/dashboard-shell.tsx` (`navGroups`) |
| Web data | `aj-technology-web/src/lib/blog.ts` |
| Web pages | `aj-technology-web/src/app/blog/…`, `NAV_LINKS` in `src/lib/site.ts`, `src/app/sitemap.ts` |

## Steps

1. **Clarify the fields** and which module the resource belongs to (`aj-web` or `aj-email-editor`). Ask whether the public website should display it. If the user doesn't say, build the admin and backend and offer the web part.
2. **Backend model.** Use `mongoose.models.X || mongoose.model("X", schema)` with an explicit `collection: "snake_case_plural"`, `timestamps: true`, `versionKey: false`, `maxlength` on strings, and indexes for unique and filtered fields.
3. **Backend routes.**
   - Validate with express-validator, then `sendValidationError`. Check the ObjectId with `param("id").custom(mongoose.Types.ObjectId.isValid)`.
   - Use the `requireDb` guard (503 when Mongo is not connected).
   - Admin routes use `requireAuth`. Add `requireSuperAdmin` only if the user asks for it.
   - Declare public routes **before** `/:id` so they aren't captured by it.
   - List responses are `{ data, pagination }`. Writes return `{ message, data }`. Duplicate keys return 409.
   - Copy only whitelisted fields from `req.body`. Never spread the body into the document.
4. **Mount** the router, add the filter and sort fields to `listQuery.js`, and add paths and schemas to `openapiSpec.js`.
5. **Admin.**
   - Add the types, API client and sort constants.
   - Build the list page (toolbar, refresh button, table, pagination, delete dialog).
   - Build the create/edit UI: a modal for small forms (like `admins/page.tsx`), or full pages plus a shared editor component for large forms (like blogs).
   - Add the nav item.
   - Next 16 rules: client pages read `params` with `use(params)`. Page files export only the default component.
6. **Web (optional).** Fetch server-side through a helper in `src/lib/` with `next: { revalidate }` that degrades to an empty result on failure. Add pages, a nav link and sitemap entries, using the site's theme classes.

## Verify before reporting done
- Backend: `node -e "require('./src/routes/<file>.js')"` and build the spec once.
- Admin and web: `npx tsc --noEmit` and lint (`npx eslint <paths>` in admin, `npx next lint` in web).
- If MongoDB isn't running locally, start a throwaway `mongodb-memory-server` in the scratchpad. Run the backend with `MSYS_NO_PATHCONV=1 MONGODB_URI=… PORT=<free port> API_PREFIX=/api-backend JWT_SECRET=test …`; without `MSYS_NO_PATHCONV`, Git Bash rewrites `/api-backend` into a Windows path. Then curl every endpoint: 401 without a token, create, validation 400, duplicate 409, update, list with filters, public visibility rules, and delete followed by a 404.
- Stop every server you started.
