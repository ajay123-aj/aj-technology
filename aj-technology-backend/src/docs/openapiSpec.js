/**
 * OpenAPI 3 spec for Swagger UI. Paths are relative to `servers[0].url`
 * (include API_PREFIX there when you use a path prefix).
 */
const {
  ADMIN_SORT_FIELDS,
  LEAD_SORT_FIELDS,
  CONTACT_SORT_FIELDS,
  BLOG_SORT_FIELDS,
} = require("../utils/listQuery");

const errorContent = {
  "application/json": {
    schema: { $ref: "#/components/schemas/Error" },
  },
};

const collectResponseContent = {
  "application/json": {
    schema: {
      type: "object",
      properties: {
        accepted: { type: "boolean" },
        throttled: { type: "boolean" },
        created: { type: "boolean" },
        syncIntervalMs: { type: "integer" },
        nextAllowedAt: { type: "string", format: "date-time" },
        data: { $ref: "#/components/schemas/WebLead" },
      },
    },
  },
};

const leadListContent = {
  "application/json": {
    schema: {
      type: "object",
      properties: {
        data: { type: "array", items: { $ref: "#/components/schemas/WebLead" } },
        pagination: {
          type: "object",
          properties: {
            total: { type: "integer" },
            page: { type: "integer" },
            limit: { type: "integer" },
            totalPages: { type: "integer" },
          },
        },
      },
    },
  },
};

const leadOneContent = {
  "application/json": {
    schema: {
      type: "object",
      properties: { data: { $ref: "#/components/schemas/WebLead" } },
    },
  },
};

const contactListContent = {
  "application/json": {
    schema: {
      type: "object",
      properties: {
        data: { type: "array", items: { $ref: "#/components/schemas/WebContact" } },
        pagination: {
          type: "object",
          properties: {
            total: { type: "integer" },
            page: { type: "integer" },
            limit: { type: "integer" },
            totalPages: { type: "integer" },
          },
        },
      },
    },
  },
};

const contactOneContent = {
  "application/json": {
    schema: {
      type: "object",
      properties: { data: { $ref: "#/components/schemas/WebContact" } },
    },
  },
};

const contactCreateContent = {
  "application/json": {
    schema: {
      type: "object",
      properties: {
        message: { type: "string" },
        data: { $ref: "#/components/schemas/WebContact" },
      },
    },
  },
};

const blogOneContent = {
  "application/json": {
    schema: { type: "object", properties: { data: { $ref: "#/components/schemas/BlogPost" } } },
  },
};

const blogListContent = {
  "application/json": {
    schema: {
      type: "object",
      properties: {
        data: { type: "array", items: { $ref: "#/components/schemas/BlogPost" } },
        pagination: { $ref: "#/components/schemas/Pagination" },
      },
    },
  },
};

const blogWriteBody = (required) => ({
  required: true,
  content: {
    "application/json": {
      schema: required
        ? { allOf: [{ $ref: "#/components/schemas/BlogPostInput" }], required: ["title"] }
        : { $ref: "#/components/schemas/BlogPostInput" },
    },
  },
});

const blogListParams = [
  { name: "page", in: "query", schema: { type: "integer", minimum: 1, default: 1 } },
  { name: "limit", in: "query", schema: { type: "integer", minimum: 1, maximum: 100, default: 10 } },
  { name: "search", in: "query", schema: { type: "string" }, description: "Title, slug, excerpt, category, author, tags" },
  { name: "category", in: "query", schema: { type: "string" } },
  { name: "tag", in: "query", schema: { type: "string" } },
];

const blogIdParam = { name: "id", in: "path", required: true, schema: { type: "string" }, description: "Mongo ObjectId" };

const blogStdErrors = {
  400: { description: "Validation failed", content: errorContent },
  401: { description: "Unauthorized", content: errorContent },
  404: { description: "Not found", content: errorContent },
  503: { description: "DB unavailable", content: errorContent },
  500: { description: "Server error", content: errorContent },
};

const blogPaths = {
  "/api/aj-web/blogs/published": {
    get: {
      tags: ["AJ-Web-Blogs"],
      summary: "List published blog posts (public, no content field)",
      parameters: blogListParams,
      responses: { 200: { description: "OK", content: blogListContent }, 400: blogStdErrors[400], 503: blogStdErrors[503] },
    },
  },
  "/api/aj-web/blogs/published/{slug}": {
    get: {
      tags: ["AJ-Web-Blogs"],
      summary: "Get one published blog post by slug (public). Increments views unless view=0.",
      parameters: [
        { name: "slug", in: "path", required: true, schema: { type: "string" } },
        { name: "view", in: "query", schema: { type: "string", enum: ["0", "1"] }, description: "Pass 0 to skip the view counter (e.g. metadata fetches)" },
      ],
      responses: { 200: { description: "OK", content: blogOneContent }, 404: blogStdErrors[404], 503: blogStdErrors[503] },
    },
  },
  "/api/aj-web/blogs": {
    get: {
      tags: ["AJ-Web-Blogs"],
      summary: "List all blog posts (admin)",
      description: "**JWT required.** Content is omitted from list rows.",
      security: [{ bearerAuth: [] }],
      parameters: [
        ...blogListParams,
        { name: "status", in: "query", schema: { type: "string", enum: ["draft", "published"] } },
        { name: "sortBy", in: "query", schema: { type: "string", enum: BLOG_SORT_FIELDS } },
        { name: "sortOrder", in: "query", schema: { type: "string", enum: ["asc", "desc"] } },
      ],
      responses: { 200: { description: "OK", content: blogListContent }, 400: blogStdErrors[400], 401: blogStdErrors[401], 503: blogStdErrors[503] },
    },
    post: {
      tags: ["AJ-Web-Blogs"],
      summary: "Create blog post (admin)",
      description: "**JWT required.** Slug is generated from the title when omitted. Publishing without publishedAt sets it to now.",
      security: [{ bearerAuth: [] }],
      requestBody: blogWriteBody(true),
      responses: {
        201: { description: "Created", content: blogOneContent },
        409: { description: "Slug already exists", content: errorContent },
        ...blogStdErrors,
      },
    },
  },
  "/api/aj-web/blogs/upload-banner": {
    post: {
      tags: ["AJ-Web-Blogs"],
      summary: "Upload a blog banner image (admin)",
      description:
        "**JWT required.** multipart/form-data with field `file`: SVG, PNG or JPG, max 5 MB. " +
        "The type is checked from the file bytes; SVGs with scripts or event handlers are rejected. " +
        "The file is stored on the server under `uploads/blog-banners/` and served at `{API base}/uploads/blog-banners/<file>`. " +
        "Save the returned `url` as the post's `coverImageUrl`.",
      security: [{ bearerAuth: [] }],
      requestBody: {
        required: true,
        content: {
          "multipart/form-data": {
            schema: { type: "object", required: ["file"], properties: { file: { type: "string", format: "binary" } } },
          },
        },
      },
      responses: {
        201: {
          description: "Uploaded",
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  url: { type: "string", example: "/uploads/blog-banners/1765650000000-3f9a1c2b7d4e5f60.png" },
                  type: { type: "string", example: "image/png" },
                  size: { type: "integer" },
                },
              },
            },
          },
        },
        400: { description: "Missing file, wrong type, unsafe SVG or too large", content: errorContent },
        401: blogStdErrors[401],
      },
    },
  },
  "/api/aj-web/blogs/{id}": {
    get: {
      tags: ["AJ-Web-Blogs"],
      summary: "Get one blog post (admin, any status)",
      security: [{ bearerAuth: [] }],
      parameters: [blogIdParam],
      responses: { 200: { description: "OK", content: blogOneContent }, ...blogStdErrors },
    },
    patch: {
      tags: ["AJ-Web-Blogs"],
      summary: "Update blog post (admin)",
      security: [{ bearerAuth: [] }],
      parameters: [blogIdParam],
      requestBody: blogWriteBody(false),
      responses: {
        200: { description: "Updated", content: blogOneContent },
        409: { description: "Slug already exists", content: errorContent },
        ...blogStdErrors,
      },
    },
    delete: {
      tags: ["AJ-Web-Blogs"],
      summary: "Delete blog post (admin)",
      security: [{ bearerAuth: [] }],
      parameters: [blogIdParam],
      responses: { 200: { description: "Deleted" }, ...blogStdErrors },
    },
  },
};

function buildOpenApiSpec(serverUrl) {
  return {
    openapi: "3.0.3",
    info: {
      title: "AJ Technology Backend API",
      version: "1.0.0",
      description:
        "Single Express API.\n\n" +
        "**All routes in this document:** `GET /` (redirect to Swagger UI), `GET /health`, `GET /openapi.json`, " +
        "`POST /api/admins/login`, `GET|POST /api/admins`, `GET|PATCH|DELETE /api/admins/{id}`, " +
        "`GET /api/aj-web/health`, `POST /api/aj-web/leads/collect`, lead list/count/detail, `POST /api/aj-web/contacts`, contact list/count/detail, blog CRUD under `/api/aj-web/blogs`, " +
        "`GET /api/aj-email-editor/health`, email-editor leads + contacts (same patterns).\n\n" +
        "1. Call **POST /api/admins/login** to get a token.\n" +
        "2. Click **Authorize** and enter `Bearer <token>` or just the token (Swagger adds Bearer).\n\n" +
        "**Roles:** `super_admin` can create/delete admins and change roles. Regular `admin` can list all, view/update only self.",
    },
    servers: [{ url: serverUrl }],
    tags: [
      { name: "Root", description: "Entry: browser redirect to interactive API docs." },
      { name: "Health", description: "Liveness" },
      { name: "Admin", description: "Admin auth and management" },
      {
        name: "AJ-Web",
        description:
          "Web module: health, public lead capture + contact form submit, JWT-protected lead/contact list (search, sort, pagination).",
      },
      {
        name: "AJ-Web-Blogs",
        description:
          "Website blog: public read of published posts by slug, JWT-protected full CRUD for admins.",
      },
      {
        name: "AJ-Email-Editor",
        description:
          "Email editor module: same as AJ-Web for leads and contacts (separate Mongo collections). Use **Authorize** for admin list APIs.",
      },
      {
        name: "OpenAPI",
        description: "Machine-readable API description (same document Swagger UI uses).",
      },
    ],
    paths: {
      "/": {
        get: {
          tags: ["Root"],
          summary: "Redirect to Swagger UI",
          description:
            "HTTP **302** to `/api-docs` (same host). Handy when opening the API base URL in a browser.",
          responses: {
            302: {
              description: "See `Location` header (typically `/api-docs`).",
              headers: {
                Location: {
                  description: "Relative URL of Swagger UI",
                  schema: { type: "string", example: "/api-docs" },
                },
              },
            },
          },
        },
      },
      "/openapi.json": {
        get: {
          tags: ["OpenAPI"],
          summary: "Download OpenAPI 3 document",
          description: "Returns this API’s full **OpenAPI 3.0** JSON (for Postman, codegen, etc.). No auth.",
          responses: {
            200: {
              description: "OpenAPI JSON",
              content: {
                "application/json": {
                  schema: { type: "object", additionalProperties: true },
                },
              },
            },
          },
        },
      },
      "/health": {
        get: {
          tags: ["Health"],
          summary: "Project health",
          description: "Includes MongoDB connection state (`db`).",
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/ProjectHealth" },
                },
              },
            },
          },
        },
      },
      "/api/admins/login": {
        post: {
          tags: ["Admin"],
          summary: "Admin login",
          description: "Returns JWT. Use as `Authorization: Bearer <token>` on other admin routes.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/LoginRequest" },
              },
            },
          },
          responses: {
            200: {
              description: "Login successful",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/LoginResponse" },
                },
              },
            },
            400: { description: "Validation failed", content: errorContent },
            401: { description: "Invalid email or password", content: errorContent },
            403: { description: "Account disabled", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/admins": {
        get: {
          tags: ["Admin"],
          summary: "List admins (paginated)",
          description:
            "Optional **search** across `name`, `email`, `mobile`, `role`, `_id` (24-char hex), and `true`/`false` for **isActive**. **sortBy** must be one of the enum values; invalid **sortBy** falls back to `createdAt`. **sortOrder** `asc` or `desc` (default `desc`).",
          security: [{ bearerAuth: [] }],
          parameters: [
            { $ref: "#/components/parameters/ListPage" },
            { $ref: "#/components/parameters/ListLimit" },
            { $ref: "#/components/parameters/ListSearch" },
            { $ref: "#/components/parameters/SortByAdmin" },
            { $ref: "#/components/parameters/ListSortOrder" },
          ],
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/AdminListResponse" },
                },
              },
            },
            400: { description: "Validation", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
        post: {
          tags: ["Admin"],
          summary: "Create admin",
          description: "Requires **super_admin**.",
          security: [{ bearerAuth: [] }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/CreateAdminRequest" },
              },
            },
          },
          responses: {
            201: {
              description: "Created",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/AdminMutationResponse" },
                },
              },
            },
            400: { description: "Validation", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            403: { description: "Super admin required", content: errorContent },
            409: { description: "Email already exists", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/admins/{id}": {
        get: {
          tags: ["Admin"],
          summary: "Get admin by id",
          description: "Super admin: any id. Admin: own id only.",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/AdminId" }],
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: { data: { $ref: "#/components/schemas/Admin" } },
                  },
                },
              },
            },
            400: { description: "Invalid id", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            403: { description: "Forbidden", content: errorContent },
            404: { description: "Not found", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
        patch: {
          tags: ["Admin"],
          summary: "Update admin",
          description:
            "Super admin: any user. Admin: self only. At least one field required. Only super can change `role` / `isActive` for others.",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/AdminId" }],
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/UpdateAdminRequest" },
              },
            },
          },
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: { $ref: "#/components/schemas/AdminMutationResponse" },
                },
              },
            },
            400: { description: "Validation / business rule", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            403: { description: "Forbidden", content: errorContent },
            404: { description: "Not found", content: errorContent },
            409: { description: "Email taken", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
        delete: {
          tags: ["Admin"],
          summary: "Delete admin",
          description: "Requires **super_admin**. Cannot delete the last **super_admin**.",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/AdminId" }],
          responses: {
            200: {
              description: "Deleted",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: { message: { type: "string" } },
                  },
                },
              },
            },
            400: { description: "Cannot delete last super admin", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            403: { description: "Super admin required", content: errorContent },
            404: { description: "Not found", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-web/health": {
        get: {
          tags: ["AJ-Web"],
          summary: "AJ-Web module health",
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      module: { type: "string", example: "aj-web" },
                      status: { type: "string", example: "ok" },
                    },
                  },
                },
              },
            },
          },
        },
      },
      "/api/aj-web/leads/collect": {
        post: {
          tags: ["AJ-Web"],
          summary: "Collect / upsert web lead (no auth)",
          description:
            "Stable **deviceId** required. One document per device. **`lastSyncedAt`** (full-sync clock) advances at most once per **LEAD_SYNC_INTERVAL_MS** (default 1h); when `throttled: true`, latest IP, **User-Agent**, page URL, geo, FCM, etc. are still saved. Server fills IP and parses **User-Agent**.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/WebLeadCollectRequest" },
              },
            },
          },
          responses: {
            200: { description: "Updated or throttled", content: collectResponseContent },
            201: { description: "Created", content: collectResponseContent },
            400: { description: "Validation", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-web/leads": {
        get: {
          tags: ["AJ-Web"],
          summary: "List web leads (paginated)",
          description:
            "**JWT required.** Optional **search** matches string columns (partial, case-insensitive), `languages` array, `_id`, integers (`visitCount`, screen sizes, etc.), decimals (`latitude`, `longitude`, `pixelRatio`, …), and `true`/`false` for **fcmPermissionGranted**. **sortBy** / **sortOrder** as documented (default sort `updatedAt` desc).",
          security: [{ bearerAuth: [] }],
          parameters: [
            { $ref: "#/components/parameters/ListPage" },
            { $ref: "#/components/parameters/ListLimit" },
            { $ref: "#/components/parameters/ListSearch" },
            { $ref: "#/components/parameters/SortByLead" },
            { $ref: "#/components/parameters/ListSortOrder" },
          ],
          responses: {
            200: { description: "OK", content: leadListContent },
            401: { description: "Unauthorized", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-web/leads/count": {
        get: {
          tags: ["AJ-Web"],
          summary: "Total web lead count",
          description:
            "**JWT required.** Same **search** filter as list (optional); returns count of matching documents.",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/ListSearch" }],
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    required: ["total"],
                    properties: { total: { type: "integer", minimum: 0, example: 42 } },
                  },
                },
              },
            },
            401: { description: "Unauthorized", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-web/leads/{id}": {
        get: {
          tags: ["AJ-Web"],
          summary: "Get one web lead (full detail)",
          description: "**JWT required.** Full document for one lead by MongoDB `_id`.",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/LeadId" }],
          responses: {
            200: { description: "OK", content: leadOneContent },
            400: { description: "Invalid id", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            404: { description: "Not found", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-web/contacts": {
        post: {
          tags: ["AJ-Web"],
          summary: "Submit contact form (no auth)",
          description:
            "Stores one row in **web_contacts**. Server sets **ip** and **userAgent** from the request.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/WebContactCreateRequest" },
              },
            },
          },
          responses: {
            201: { description: "Created", content: contactCreateContent },
            400: { description: "Validation", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
        get: {
          tags: ["AJ-Web"],
          summary: "List web contacts (paginated)",
          description:
            "**JWT required.** **search** matches name, email, phone, subject, message, pageUrl, ip, userAgent, or `_id`. **sortBy** from enum; default **createdAt** desc.",
          security: [{ bearerAuth: [] }],
          parameters: [
            { $ref: "#/components/parameters/ListPage" },
            { $ref: "#/components/parameters/ListLimit" },
            { $ref: "#/components/parameters/ListSearch" },
            { $ref: "#/components/parameters/SortByContact" },
            { $ref: "#/components/parameters/ListSortOrder" },
          ],
          responses: {
            200: { description: "OK", content: contactListContent },
            400: { description: "Validation", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-web/contacts/count": {
        get: {
          tags: ["AJ-Web"],
          summary: "Total web contact count",
          description: "**JWT required.** Optional **search** (same as list).",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/ListSearch" }],
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    required: ["total"],
                    properties: { total: { type: "integer", minimum: 0 } },
                  },
                },
              },
            },
            401: { description: "Unauthorized", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-web/contacts/{id}": {
        get: {
          tags: ["AJ-Web"],
          summary: "Get one web contact",
          description: "**JWT required.**",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/ContactId" }],
          responses: {
            200: { description: "OK", content: contactOneContent },
            400: { description: "Invalid id", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            404: { description: "Not found", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-email-editor/leads/collect": {
        post: {
          tags: ["AJ-Email-Editor"],
          summary: "Collect / upsert email-editor lead (no auth)",
          description:
            "Same behavior as **AJ-Web** collect: stable **deviceId**; **email_editor_leads** collection; **`lastSyncedAt`** throttled as in AJ-Web; latest collect fields still persist when throttled.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/WebLeadCollectRequest" },
              },
            },
          },
          responses: {
            200: { description: "Updated or throttled", content: collectResponseContent },
            201: { description: "Created", content: collectResponseContent },
            400: { description: "Validation", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-email-editor/leads": {
        get: {
          tags: ["AJ-Email-Editor"],
          summary: "List email-editor leads (paginated)",
          description:
            "**JWT required.** Same search/sort behavior and response shape as **AJ-Web** leads.",
          security: [{ bearerAuth: [] }],
          parameters: [
            { $ref: "#/components/parameters/ListPage" },
            { $ref: "#/components/parameters/ListLimit" },
            { $ref: "#/components/parameters/ListSearch" },
            { $ref: "#/components/parameters/SortByLead" },
            { $ref: "#/components/parameters/ListSortOrder" },
          ],
          responses: {
            200: { description: "OK", content: leadListContent },
            401: { description: "Unauthorized", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-email-editor/leads/count": {
        get: {
          tags: ["AJ-Email-Editor"],
          summary: "Total email-editor lead count",
          description: "**JWT required.** Same optional **search** as list; count of matching **email_editor_leads**.",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/ListSearch" }],
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    required: ["total"],
                    properties: { total: { type: "integer", minimum: 0, example: 42 } },
                  },
                },
              },
            },
            401: { description: "Unauthorized", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-email-editor/leads/{id}": {
        get: {
          tags: ["AJ-Email-Editor"],
          summary: "Get one email-editor lead (full detail)",
          description: "**JWT required.** Full document for one lead by MongoDB `_id`.",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/LeadId" }],
          responses: {
            200: { description: "OK", content: leadOneContent },
            400: { description: "Invalid id", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            404: { description: "Not found", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-email-editor/contacts": {
        post: {
          tags: ["AJ-Email-Editor"],
          summary: "Submit contact form (no auth)",
          description: "Stored in **email_editor_contacts**; same body as AJ-Web contacts.",
          requestBody: {
            required: true,
            content: {
              "application/json": {
                schema: { $ref: "#/components/schemas/WebContactCreateRequest" },
              },
            },
          },
          responses: {
            201: { description: "Created", content: contactCreateContent },
            400: { description: "Validation", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
        get: {
          tags: ["AJ-Email-Editor"],
          summary: "List email-editor contacts (paginated)",
          description: "**JWT required.** Same query params as **AJ-Web** contacts.",
          security: [{ bearerAuth: [] }],
          parameters: [
            { $ref: "#/components/parameters/ListPage" },
            { $ref: "#/components/parameters/ListLimit" },
            { $ref: "#/components/parameters/ListSearch" },
            { $ref: "#/components/parameters/SortByContact" },
            { $ref: "#/components/parameters/ListSortOrder" },
          ],
          responses: {
            200: { description: "OK", content: contactListContent },
            400: { description: "Validation", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-email-editor/contacts/count": {
        get: {
          tags: ["AJ-Email-Editor"],
          summary: "Total email-editor contact count",
          description: "**JWT required.** Optional **search**.",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/ListSearch" }],
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    required: ["total"],
                    properties: { total: { type: "integer", minimum: 0 } },
                  },
                },
              },
            },
            401: { description: "Unauthorized", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-email-editor/contacts/{id}": {
        get: {
          tags: ["AJ-Email-Editor"],
          summary: "Get one email-editor contact",
          security: [{ bearerAuth: [] }],
          parameters: [{ $ref: "#/components/parameters/ContactId" }],
          responses: {
            200: { description: "OK", content: contactOneContent },
            400: { description: "Invalid id", content: errorContent },
            401: { description: "Unauthorized", content: errorContent },
            404: { description: "Not found", content: errorContent },
            503: { description: "DB unavailable", content: errorContent },
            500: { description: "Server error", content: errorContent },
          },
        },
      },
      "/api/aj-email-editor/health": {
        get: {
          tags: ["AJ-Email-Editor"],
          summary: "AJ-Email-Editor module health",
          responses: {
            200: {
              description: "OK",
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    properties: {
                      module: { type: "string", example: "aj-email-editor" },
                      status: { type: "string", example: "ok" },
                    },
                  },
                },
              },
            },
          },
        },
      },
      ...blogPaths,
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
      parameters: {
        AdminId: {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "string", pattern: "^[a-fA-F0-9]{24}$" },
          description: "MongoDB ObjectId",
        },
        LeadId: {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "string", pattern: "^[a-fA-F0-9]{24}$" },
          description: "Lead MongoDB ObjectId (AJ-Web or AJ-Email-Editor)",
        },
        ContactId: {
          name: "id",
          in: "path",
          required: true,
          schema: { type: "string", pattern: "^[a-fA-F0-9]{24}$" },
          description: "Contact MongoDB ObjectId (AJ-Web or AJ-Email-Editor)",
        },
        ListPage: {
          name: "page",
          in: "query",
          schema: { type: "integer", minimum: 1, default: 1 },
        },
        ListLimit: {
          name: "limit",
          in: "query",
          schema: { type: "integer", minimum: 1, maximum: 100, default: 10 },
        },
        ListSearch: {
          name: "search",
          in: "query",
          schema: { type: "string", maxLength: 200 },
          description: "Filter rows before pagination (see operation description).",
        },
        ListSortOrder: {
          name: "sortOrder",
          in: "query",
          schema: { type: "string", enum: ["asc", "desc"], default: "desc" },
        },
        SortByAdmin: {
          name: "sortBy",
          in: "query",
          schema: { type: "string", enum: ADMIN_SORT_FIELDS },
          description: "Sort field. Unknown values are ignored; default column used.",
        },
        SortByLead: {
          name: "sortBy",
          in: "query",
          schema: { type: "string", enum: LEAD_SORT_FIELDS },
          description: "Sort field. Unknown values are ignored; default `updatedAt`.",
        },
        SortByContact: {
          name: "sortBy",
          in: "query",
          schema: { type: "string", enum: CONTACT_SORT_FIELDS },
          description: "Sort field. Unknown values are ignored; default `createdAt`.",
        },
      },
      schemas: {
        Admin: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            email: { type: "string", format: "email" },
            mobile: { type: "string" },
            role: { type: "string", enum: ["admin", "super_admin"] },
            isActive: { type: "boolean" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        LoginRequest: {
          type: "object",
          required: ["email", "password"],
          properties: {
            email: { type: "string", format: "email" },
            password: { type: "string", format: "password" },
          },
        },
        LoginResponse: {
          type: "object",
          properties: {
            message: { type: "string" },
            token: { type: "string" },
            data: { $ref: "#/components/schemas/Admin" },
          },
        },
        CreateAdminRequest: {
          type: "object",
          required: ["email", "mobile", "password"],
          properties: {
            email: { type: "string", format: "email" },
            mobile: { type: "string", minLength: 8, maxLength: 20 },
            password: { type: "string", minLength: 6 },
            name: { type: "string" },
            role: { type: "string", enum: ["admin", "super_admin"] },
            isActive: { type: "boolean" },
          },
        },
        UpdateAdminRequest: {
          type: "object",
          minProperties: 1,
          properties: {
            email: { type: "string", format: "email" },
            mobile: { type: "string", minLength: 8, maxLength: 20 },
            password: { type: "string", minLength: 6 },
            name: { type: "string" },
            role: { type: "string", enum: ["admin", "super_admin"] },
            isActive: { type: "boolean" },
          },
        },
        AdminListResponse: {
          type: "object",
          properties: {
            data: { type: "array", items: { $ref: "#/components/schemas/Admin" } },
            pagination: {
              type: "object",
              properties: {
                total: { type: "integer" },
                page: { type: "integer" },
                limit: { type: "integer" },
                totalPages: { type: "integer" },
              },
            },
          },
        },
        AdminMutationResponse: {
          type: "object",
          properties: {
            message: { type: "string" },
            data: { $ref: "#/components/schemas/Admin" },
          },
        },
        Error: {
          type: "object",
          properties: {
            error: { type: "string" },
            details: {
              description: "Validation errors (array) or server message (string), depending on endpoint.",
              oneOf: [
                { type: "array", items: { type: "object", additionalProperties: true } },
                { type: "string" },
              ],
            },
          },
        },
        WebLeadCollectRequest: {
          type: "object",
          required: ["deviceId"],
          properties: {
            deviceId: { type: "string", minLength: 4, maxLength: 512 },
            latitude: { type: "number" },
            longitude: { type: "number" },
            locationAccuracy: { type: "number" },
            language: { type: "string" },
            languages: { type: "array", items: { type: "string" } },
            timezone: { type: "string" },
            screenWidth: { type: "integer" },
            screenHeight: { type: "integer" },
            colorDepth: { type: "integer" },
            pixelRatio: { type: "number" },
            viewportWidth: { type: "integer" },
            viewportHeight: { type: "integer" },
            referrer: { type: "string" },
            pageUrl: { type: "string" },
            fcmToken: { type: "string" },
            fcmPermissionGranted: { type: "boolean" },
            lifetimeOpenCount: { type: "integer", minimum: 0 },
            userAgent: { type: "string" },
            extra: { type: "object" },
          },
        },
        ProjectHealth: {
          type: "object",
          properties: {
            project: { type: "string", example: "aj-technology-backend" },
            status: { type: "string", example: "ok" },
            db: {
              type: "string",
              enum: ["connected", "connecting", "disconnected"],
              description: "Mongoose connection state",
            },
          },
        },
        WebLead: {
          type: "object",
          properties: {
            _id: { type: "string" },
            deviceId: { type: "string" },
            visitCount: { type: "integer" },
            lastSyncedAt: { type: "string", format: "date-time" },
            firstSeenAt: { type: "string", format: "date-time" },
            latitude: { type: "number" },
            longitude: { type: "number" },
            locationAccuracy: { type: "number" },
            ip: { type: "string" },
            forwardedFor: { type: "string" },
            userAgent: { type: "string" },
            browserName: { type: "string" },
            browserVersion: { type: "string" },
            engineName: { type: "string" },
            engineVersion: { type: "string" },
            osName: { type: "string" },
            osVersion: { type: "string" },
            deviceVendor: { type: "string" },
            deviceModel: { type: "string" },
            deviceType: { type: "string" },
            cpuArchitecture: { type: "string" },
            language: { type: "string" },
            languages: { type: "array", items: { type: "string" } },
            timezone: { type: "string" },
            screenWidth: { type: "integer" },
            screenHeight: { type: "integer" },
            colorDepth: { type: "integer" },
            pixelRatio: { type: "number" },
            viewportWidth: { type: "integer" },
            viewportHeight: { type: "integer" },
            referrer: { type: "string" },
            pageUrl: { type: "string" },
            fcmToken: { type: "string" },
            fcmPermissionGranted: { type: "boolean" },
            lifetimeOpenCount: { type: "integer" },
            extra: { type: "object" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        WebContactCreateRequest: {
          type: "object",
          required: ["name", "email", "message"],
          properties: {
            name: { type: "string", maxLength: 200 },
            email: { type: "string", format: "email" },
            phone: { type: "string", maxLength: 40 },
            subject: { type: "string", maxLength: 500 },
            message: { type: "string", maxLength: 10000 },
            pageUrl: { type: "string", maxLength: 2000 },
            extra: { type: "object" },
          },
        },
        WebContact: {
          type: "object",
          properties: {
            _id: { type: "string" },
            name: { type: "string" },
            email: { type: "string" },
            phone: { type: "string" },
            subject: { type: "string" },
            message: { type: "string" },
            pageUrl: { type: "string" },
            ip: { type: "string" },
            userAgent: { type: "string" },
            extra: { type: "object" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        Pagination: {
          type: "object",
          properties: {
            total: { type: "integer" },
            page: { type: "integer" },
            limit: { type: "integer" },
            totalPages: { type: "integer" },
          },
        },
        BlogPostInput: {
          type: "object",
          properties: {
            title: { type: "string", maxLength: 200 },
            slug: { type: "string", pattern: "^[a-z0-9]+(?:-[a-z0-9]+)*$" },
            excerpt: { type: "string", maxLength: 500 },
            content: { type: "string", description: "Markdown" },
            coverImageUrl: { type: "string" },
            category: { type: "string" },
            tags: { type: "array", items: { type: "string" } },
            authorName: { type: "string" },
            status: { type: "string", enum: ["draft", "published"] },
            publishedAt: { type: "string", format: "date-time", nullable: true },
            seoTitle: { type: "string" },
            seoDescription: { type: "string" },
          },
        },
        BlogPost: {
          allOf: [
            { $ref: "#/components/schemas/BlogPostInput" },
            {
              type: "object",
              properties: {
                _id: { type: "string" },
                views: { type: "integer" },
                createdAt: { type: "string", format: "date-time" },
                updatedAt: { type: "string", format: "date-time" },
              },
            },
          ],
        },
      },
    },
  };
}

function resolveSwaggerServerUrl({ port, apiPrefix }) {
  const fromEnv = process.env.SWAGGER_SERVER_URL;
  if (fromEnv && fromEnv.trim()) {
    return fromEnv.trim().replace(/\/+$/, "");
  }
  const host = process.env.SWAGGER_HOST || "localhost";
  const rawPort = port != null ? port : process.env.PORT;
  const p = Number(rawPort) || 3001;
  const prefix = apiPrefix || "";
  return `http://${host}:${p}${prefix}`;
}

module.exports = { buildOpenApiSpec, resolveSwaggerServerUrl };
