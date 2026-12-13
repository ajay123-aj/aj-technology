const path = require("path");
const dotenv = require("dotenv");
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const { connectDb, mongoose } = require("./db/connectDb");
const { buildOpenApiSpec, resolveSwaggerServerUrl } = require("./docs/openapiSpec");
const { ensureSuperAdmin } = require("./seed/ensureSuperAdmin");
const adminsRouter = require("./routes/admins");
const ajWebRouter = require("./routes/ajWeb");
const ajEmailEditorRouter = require("./routes/ajEmailEditor");
const { UPLOADS_ROOT, ensureUploadDirs, setUploadHeaders } = require("./utils/uploads");

const envPath = path.join(__dirname, "..", ".env");
dotenv.config({ path: envPath });

function normalizeApiPrefix(raw) {
  if (!raw || typeof raw !== "string") {
    return "";
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return "";
  }
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.replace(/\/+$/, "");
}

const app = express();
if (process.env.TRUST_PROXY === "1") {
  app.set("trust proxy", 1);
}
const port = Number(process.env.PORT) || 3001;
const mongoUri = process.env.MONGODB_URI;
const apiPrefix = normalizeApiPrefix(process.env.API_PREFIX);

console.log(`[config] .env: ${envPath}`);
console.log(`[config] API_PREFIX=${JSON.stringify(apiPrefix)}`);

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET is required. Copy .env.example to .env and set JWT_SECRET.");
  process.exit(1);
}

app.use(
  cors({
    origin: true,
    credentials: true,
  })
);
app.use(express.json());

const swaggerServerUrl = resolveSwaggerServerUrl({ port, apiPrefix });
const openApiDocument = buildOpenApiSpec(swaggerServerUrl);

const swaggerUiOptions = {
  explorer: true,
  customSiteTitle: "AJ Technology Backend API",
  swaggerOptions: {
    docExpansion: "list",
    filter: true,
    showRequestHeaders: true,
  },
};

function mountDocs(basePath) {
  const root = basePath || "";
  app.get(`${root}/openapi.json`, (_req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.json(openApiDocument);
  });
  // swagger-ui-express v5: `serve` is an array of middleware — spread it.
  app.use(
    `${root}/api-docs`,
    ...swaggerUi.serve,
    swaggerUi.setup(openApiDocument, swaggerUiOptions)
  );
}

app.get("/", (_req, res) => {
  res.redirect("/api-docs");
});

mountDocs("");
if (apiPrefix) {
  mountDocs(apiPrefix);
}

const apiRouter = express.Router();

apiRouter.get("/health", (_req, res) => {
  const state = mongoose.connection.readyState;
  const db =
    state === 1 ? "connected" : state === 2 ? "connecting" : "disconnected";
  res.json({
    project: "aj-technology-backend",
    status: "ok",
    db,
  });
});

// Uploaded files (blog banners …) stored on this server's disk — public, read-only.
ensureUploadDirs();
apiRouter.use(
  "/uploads",
  express.static(UPLOADS_ROOT, { index: false, dotfiles: "deny", fallthrough: true, setHeaders: setUploadHeaders })
);

apiRouter.use("/api/admins", adminsRouter);
apiRouter.use("/api/aj-web", ajWebRouter);
apiRouter.use("/api/aj-email-editor", ajEmailEditorRouter);

if (apiPrefix) {
  app.use(apiPrefix, apiRouter);
} else {
  app.use(apiRouter);
}

app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.originalUrl}` });
});

function startServer() {
  const server = app.listen(port, () => {
    const host = process.env.SWAGGER_HOST || "localhost";
    console.log(`\nAPI listening: http://${host}:${port}`);
    console.log(`Swagger UI:  http://${host}:${port}/api-docs`);
    console.log(`OpenAPI JSON: http://${host}:${port}/openapi.json`);
    if (apiPrefix) {
      console.log(`API base:      http://${host}:${port}${apiPrefix}  (e.g. POST ...${apiPrefix}/api/admins/login)`);
      console.log(`Swagger (alt): http://${host}:${port}${apiPrefix}/api-docs`);
    }
    console.log(`Health:        http://${host}:${port}${apiPrefix || ""}/health\n`);

    void (async () => {
      try {
        await connectDb(mongoUri);
      } catch (error) {
        console.error(
          "[startup] MongoDB connection failed — Swagger still works; admin APIs need a working MONGODB_URI.\n",
          `           ${error.message}\n`
        );
        return;
      }
      try {
        await ensureSuperAdmin();
      } catch (error) {
        console.error("[startup] Super-admin seed failed:", error.message);
      }
    })();
  });

  server.on("error", (err) => {
    if (err.code === "EADDRINUSE") {
      console.error(
        `\nPort ${port} is already in use. Stop the other Node process (or change PORT in .env).\n`
      );
      process.exit(1);
    }
    console.error(err);
    process.exit(1);
  });
}

startServer();
