# AJ Technology — workspace guide

Three independent apps (each has its own `package.json`, `node_modules` and git repo where present). There is no root package.

| Folder | Stack | Dev port | Role |
| --- | --- | --- | --- |
| `aj-technology-backend/` | Express 4, Mongoose 8, express-validator, JWT, Swagger (CommonJS JS) | `PORT` in `.env` | Single API for all modules |
| `aj-technology-admin/` | **Next.js 16** App Router, React 19, Tailwind v4, TypeScript | 4001 (`.env.development`) | Admin dashboard |
| `aj-technology-web/` | **Next.js 14** App Router, React 18, Tailwind v3, TypeScript | 4000 | Public marketing site + blog |

Run each with `npm run dev` inside its folder.

## Backend (`aj-technology-backend`)
- Entry `src/index.js`. Routes mount under optional `API_PREFIX` (e.g. `/api-backend`), then `/api/admins`, `/api/aj-web`, `/api/aj-email-editor`.
- Module routers: `src/routes/ajWeb.js` → `webLeads`, `webContacts`, `blogs`; `src/routes/ajEmailEditor.js` → email-editor leads/contacts.
- Models in `src/models/*.js` with an explicit `collection` name, `timestamps: true`, `versionKey: false`.
- Auth: `requireAuth` / `requireSuperAdmin` from `src/middleware/auth.js` (Bearer JWT, sets `req.admin = { id, email, role }`).
- Lists use `page`, `limit` (≤100), `search`, `sortBy`, `sortOrder`, and return `{ data, pagination: { total, page, limit, totalPages } }`. Search filters and allowed sort fields live in `src/utils/listQuery.js`.
- Errors are `{ error, details? }` JSON with 400 (validation) / 401 / 403 / 404 / 409 (duplicate) / 503 (DB not connected) / 500.
- Every new endpoint must also be added to `src/docs/openapiSpec.js` (Swagger at `/api-docs`).

## Admin (`aj-technology-admin`)
- **Read `aj-technology-admin/AGENTS.md`**: Next 16 differs from older Next. Check `node_modules/next/dist/docs/` before using a Next API. Example: dynamic `params` is a `Promise`; read it in client pages with `use(params)`.
- Pages are client components under `src/app/(dashboard)/…` (guarded by `AuthGate`). Sidebar items: `navGroups` in `src/components/dashboard-shell.tsx`.
- API calls go through `apiRequest()` in `src/lib/api/client.ts` and are proxied to `BACKEND_URL` by `src/app/api-backend/[[...path]]/route.ts`. One file per module in `src/lib/api/`, with types in `src/lib/types/` and sort fields in `src/lib/constants/list-query.ts`, kept in sync with the backend.
- UI pattern: `ListQueryToolbar` + `TableRefreshButton` + table + Previous/Next pagination. Zinc palette with `dark:` variants. Reference pages: `admins/page.tsx` (modal CRUD) and `aj-web/blogs/` (full-page editor CRUD).
- Page files may only export the default component; shared pieces belong in `src/components/`.

## Web (`aj-technology-web`)
- Server components; pages compose `Navbar`, `PageHero`, content, `CtaBanner`, `Footer`. Nav links: `NAV_LINKS` in `src/lib/site.ts`. Keep `src/app/sitemap.ts` updated.
- Theme tokens are CSS variables (`text-fg`, `text-muted`, `bg-bg`, `card`, `chip`, `btn-primary`, `btn-ghost`, `container-x`, `h-display`, `lead`).
- One env var for the backend: `NEXT_PUBLIC_API_URL` (e.g. `https://aj-api.ajtechhub.com/api-backend`). Build every endpoint with `apiUrl("/api/...")` from `src/lib/apiUrl.ts`; never add per-endpoint URL variables.

## Blog module
- Backend: `src/models/BlogPost.js` (collection `blog_posts`), `src/routes/blogs.js` at `/api/aj-web/blogs`.
  - Public: `GET /published`, `GET /published/:slug` (increments `views` unless `?view=0`).
  - Admin (JWT): `GET /`, `GET /:id`, `POST /`, `PATCH /:id`, `DELETE /:id`.
  - When no slug is given, one is built from the title (`-2`, `-3`… on clashes). An explicit duplicate slug returns 409. Publishing without a `publishedAt` sets it to now.
- Admin: `src/app/(dashboard)/aj-web/blogs/` (list, `new`, `[id]`), `src/components/blog-editor.tsx` (Markdown with preview), `src/components/delete-blog-dialog.tsx`.
- Starter content: `src/seed/blogPosts.js` (10 product + 4 service posts), loaded by `npm run seed:blogs`. It adds only slugs that don't exist yet and never overwrites posts edited in the admin. Product facts in those posts must match `aj-technology-web/src/lib/products.ts`.
- Banners are uploaded in the admin (SVG/PNG/JPG, max 5 MB) via `POST /api/aj-web/blogs/upload-banner` (multer, type checked from file bytes, scripted SVGs rejected). Files are saved on the backend server in `uploads/blog-banners/` (`UPLOADS_DIR` overrides; gitignored, needs a persistent volume in Docker) and served at `{API base}/uploads/...`. `coverImageUrl` stores the path relative to the API base (`/uploads/blog-banners/<file>`); admin resolves it with `src/lib/asset-url.ts`, web with `resolveBlogImage()` in `src/lib/blog.ts`. Replaced or deleted banners are removed from disk when no post uses them (`src/utils/uploads.js`). Starter banners are 1600×900 PNGs in `src/seed/banners/` (`npm run banners:generate` writes SVG sources to `src/seed/banners/svg/` and renders PNGs with headless Edge/Chrome); `seed:blogs` copies them into the uploads folder and moves posts off older starter banners (never off admin uploads).
- Web: `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx` (cached for 60s, rendered with `marked`), `src/lib/blog.ts`, view counter `src/components/BlogViewTracker.tsx` → `src/app/api/blog/[slug]/view/route.ts`.

## Conventions
- Do not commit `.env` files. Document new variables in `.env.example` / `.env.development`.
- Verify with `npx tsc --noEmit` plus lint in the Next apps, and `node -e "require('./src/routes/<file>')"` for backend routes.
- For adding a new resource across all three apps, use the `/add-crud-module` skill.
