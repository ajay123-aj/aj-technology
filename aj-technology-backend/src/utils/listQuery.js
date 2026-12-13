const { mongoose } = require("../db/connectDb");

function escapeRegex(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/**
 * @param {string} [sortBy]
 * @param {string} [sortOrder] asc | desc
 * @param {string[]} allowedFields
 * @param {string} defaultField
 * @param {"asc"|"desc"} defaultOrder
 */
function buildSort(sortBy, sortOrder, allowedFields, defaultField, defaultOrder = "desc") {
  const allowed = new Set(allowedFields);
  const field = sortBy && allowed.has(sortBy) ? sortBy : defaultField;
  const order = (sortOrder || "").toString().toLowerCase();
  const dir =
    order === "asc"
      ? 1
      : order === "desc"
        ? -1
        : defaultOrder === "asc"
          ? 1
          : -1;
  return { [field]: dir };
}

function adminListFilter(search) {
  const q = search != null ? String(search).trim() : "";
  if (!q) {
    return {};
  }
  const re = new RegExp(escapeRegex(q), "i");
  const or = [
    { name: re },
    { email: re },
    { mobile: re },
    { role: re },
  ];
  if (mongoose.Types.ObjectId.isValid(q)) {
    or.push({ _id: q });
  }
  const lower = q.toLowerCase();
  if (lower === "true" || lower === "false") {
    or.push({ isActive: lower === "true" });
  }
  return { $or: or };
}

const LEAD_STRING_FIELDS = [
  "deviceId",
  "ip",
  "forwardedFor",
  "userAgent",
  "browserName",
  "browserVersion",
  "engineName",
  "engineVersion",
  "osName",
  "osVersion",
  "deviceVendor",
  "deviceModel",
  "deviceType",
  "cpuArchitecture",
  "language",
  "timezone",
  "referrer",
  "pageUrl",
  "fcmToken",
];

const LEAD_SORT_FIELDS = [
  "_id",
  "deviceId",
  "visitCount",
  "lastSyncedAt",
  "firstSeenAt",
  "latitude",
  "longitude",
  "locationAccuracy",
  "ip",
  "forwardedFor",
  "userAgent",
  "browserName",
  "browserVersion",
  "engineName",
  "engineVersion",
  "osName",
  "osVersion",
  "deviceVendor",
  "deviceModel",
  "deviceType",
  "cpuArchitecture",
  "language",
  "timezone",
  "screenWidth",
  "screenHeight",
  "colorDepth",
  "pixelRatio",
  "viewportWidth",
  "viewportHeight",
  "referrer",
  "pageUrl",
  "fcmToken",
  "fcmPermissionGranted",
  "lifetimeOpenCount",
  "createdAt",
  "updatedAt",
];

function leadListFilter(search) {
  const q = search != null ? String(search).trim() : "";
  if (!q) {
    return {};
  }
  const re = new RegExp(escapeRegex(q), "i");
  const or = [];
  for (const f of LEAD_STRING_FIELDS) {
    or.push({ [f]: re });
  }
  or.push({ languages: re });
  if (mongoose.Types.ObjectId.isValid(q)) {
    or.push({ _id: q });
  }
  if (/^-?\d+$/.test(q)) {
    const n = parseInt(q, 10);
    or.push(
      { visitCount: n },
      { lifetimeOpenCount: n },
      { screenWidth: n },
      { screenHeight: n },
      { colorDepth: n },
      { viewportWidth: n },
      { viewportHeight: n }
    );
  }
  const lower = q.toLowerCase();
  if (lower === "true" || lower === "false") {
    or.push({ fcmPermissionGranted: lower === "true" });
  }
  const asNum = Number(q);
  if (q !== "" && !Number.isNaN(asNum) && Number.isFinite(asNum)) {
    or.push(
      { latitude: asNum },
      { longitude: asNum },
      { locationAccuracy: asNum },
      { pixelRatio: asNum }
    );
  }
  return { $or: or };
}

const CONTACT_STRING_FIELDS = [
  "name",
  "email",
  "phone",
  "subject",
  "message",
  "pageUrl",
  "ip",
  "userAgent",
];

const CONTACT_SORT_FIELDS = [
  "_id",
  "name",
  "email",
  "phone",
  "subject",
  "message",
  "pageUrl",
  "ip",
  "userAgent",
  "createdAt",
  "updatedAt",
];

function contactListFilter(search) {
  const q = search != null ? String(search).trim() : "";
  if (!q) {
    return {};
  }
  const re = new RegExp(escapeRegex(q), "i");
  const or = CONTACT_STRING_FIELDS.map((f) => ({ [f]: re }));
  if (mongoose.Types.ObjectId.isValid(q)) {
    or.push({ _id: q });
  }
  return { $or: or };
}

const BLOG_SORT_FIELDS = [
  "_id",
  "title",
  "slug",
  "category",
  "status",
  "authorName",
  "publishedAt",
  "views",
  "createdAt",
  "updatedAt",
];

function blogListFilter(search) {
  const q = search != null ? String(search).trim() : "";
  if (!q) {
    return {};
  }
  const re = new RegExp(escapeRegex(q), "i");
  const or = ["title", "slug", "excerpt", "category", "authorName"].map((f) => ({ [f]: re }));
  or.push({ tags: re });
  if (mongoose.Types.ObjectId.isValid(q)) {
    or.push({ _id: q });
  }
  return { $or: or };
}

module.exports = {
  buildSort,
  blogListFilter,
  BLOG_SORT_FIELDS,
  adminListFilter,
  leadListFilter,
  contactListFilter,
  ADMIN_SORT_FIELDS: ["_id", "name", "email", "mobile", "role", "isActive", "createdAt", "updatedAt"],
  LEAD_SORT_FIELDS,
  CONTACT_SORT_FIELDS,
};
