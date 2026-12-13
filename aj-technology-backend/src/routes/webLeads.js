const express = require("express");
const { body, param, query, validationResult } = require("express-validator");
const UAParser = require("ua-parser-js");
const { mongoose } = require("../db/connectDb");
const WebLead = require("../models/WebLead");
const { requireAuth } = require("../middleware/auth");
const { buildSort, leadListFilter, LEAD_SORT_FIELDS } = require("../utils/listQuery");
const { applyThrottledLeadCollect } = require("../utils/applyThrottledLeadCollect");

const router = express.Router();

const SYNC_MS = Number(process.env.LEAD_SYNC_INTERVAL_MS) || 60 * 60 * 1000;

function sendValidationError(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  return res.status(400).json({ error: "Validation failed", details: errors.array() });
}

function getClientIp(req) {
  const xff = req.headers["x-forwarded-for"];
  if (xff && typeof xff === "string") {
    return xff.split(",")[0].trim();
  }
  if (Array.isArray(xff) && xff[0]) {
    return String(xff[0]).trim();
  }
  return req.ip || req.socket?.remoteAddress || "";
}

function parseUserAgent(ua) {
  if (!ua || typeof ua !== "string") {
    return {
      browserName: "",
      browserVersion: "",
      engineName: "",
      engineVersion: "",
      osName: "",
      osVersion: "",
      deviceVendor: "",
      deviceModel: "",
      deviceType: "",
      cpuArchitecture: "",
    };
  }
  const p = new UAParser(ua).getResult();
  return {
    browserName: p.browser?.name || "",
    browserVersion: p.browser?.version || "",
    engineName: p.engine?.name || "",
    engineVersion: p.engine?.version || "",
    osName: p.os?.name || "",
    osVersion: p.os?.version || "",
    deviceVendor: p.device?.vendor || "",
    deviceModel: p.device?.model || "",
    deviceType: p.device?.type || "",
    cpuArchitecture: p.cpu?.architecture || "",
  };
}

function buildLeadPatch(req, body) {
  const ua = req.headers["user-agent"] || body.userAgent || "";
  const parsed = parseUserAgent(ua);
  const ip = getClientIp(req);
  const forwarded =
    typeof req.headers["x-forwarded-for"] === "string"
      ? req.headers["x-forwarded-for"]
      : Array.isArray(req.headers["x-forwarded-for"])
        ? req.headers["x-forwarded-for"].join(", ")
        : "";

  const patch = {
    userAgent: ua || undefined,
    ip: ip || undefined,
    forwardedFor: forwarded || undefined,
    ...parsed,
    latitude: body.latitude,
    longitude: body.longitude,
    locationAccuracy: body.locationAccuracy,
    language: body.language,
    languages: Array.isArray(body.languages) ? body.languages : undefined,
    timezone: body.timezone,
    screenWidth: body.screenWidth,
    screenHeight: body.screenHeight,
    colorDepth: body.colorDepth,
    pixelRatio: body.pixelRatio,
    viewportWidth: body.viewportWidth,
    viewportHeight: body.viewportHeight,
    referrer: body.referrer,
    pageUrl: body.pageUrl,
    fcmToken: body.fcmToken,
    fcmPermissionGranted: body.fcmPermissionGranted,
    extra: body.extra && typeof body.extra === "object" ? body.extra : undefined,
  };

  if (typeof body.lifetimeOpenCount === "number" && Number.isFinite(body.lifetimeOpenCount)) {
    patch.lifetimeOpenCount = Math.max(0, Math.floor(body.lifetimeOpenCount));
  }

  Object.keys(patch).forEach((k) => {
    if (patch[k] === undefined) {
      delete patch[k];
    }
  });

  return patch;
}

function nextAllowedAt(lastSyncedAt) {
  return new Date(lastSyncedAt.getTime() + SYNC_MS);
}

/**
 * Public: no auth. `lastSyncedAt` advances at most once per LEAD_SYNC_INTERVAL_MS; each collect
 * still updates latest IP, UA, pageUrl, geo, FCM, etc. `visitCount` increments every request.
 */
router.post(
  "/collect",
  [
    body("deviceId")
      .isString()
      .trim()
      .isLength({ min: 4, max: 512 })
      .withMessage("deviceId is required (stable per device/browser profile)"),
    body("latitude").optional().isFloat({ min: -90, max: 90 }),
    body("longitude").optional().isFloat({ min: -180, max: 180 }),
    body("locationAccuracy").optional().isFloat({ min: 0 }),
    body("language").optional().isString().trim(),
    body("languages").optional().isArray(),
    body("timezone").optional().isString().trim(),
    body("screenWidth").optional().isInt({ min: 0 }),
    body("screenHeight").optional().isInt({ min: 0 }),
    body("colorDepth").optional().isInt({ min: 0 }),
    body("pixelRatio").optional().isFloat({ min: 0 }),
    body("viewportWidth").optional().isInt({ min: 0 }),
    body("viewportHeight").optional().isInt({ min: 0 }),
    body("referrer").optional().isString().trim(),
    body("pageUrl").optional().isString().trim(),
    body("fcmToken").optional().isString().trim(),
    body("fcmPermissionGranted").optional().isBoolean(),
    body("lifetimeOpenCount").optional().isInt({ min: 0 }),
    body("userAgent").optional().isString().trim(),
    body("extra").optional().isObject(),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: "Database unavailable" });
      }

      const { deviceId } = req.body;
      const now = new Date();
      const patch = buildLeadPatch(req, req.body);

      let lead = await WebLead.findOne({ deviceId });

      if (lead && lead.lastSyncedAt) {
        const elapsed = now.getTime() - lead.lastSyncedAt.getTime();
        if (elapsed < SYNC_MS) {
          applyThrottledLeadCollect(lead, patch);
          await lead.save();
          return res.status(200).json({
            accepted: false,
            throttled: true,
            syncIntervalMs: SYNC_MS,
            nextAllowedAt: nextAllowedAt(lead.lastSyncedAt).toISOString(),
            data: lead.toObject(),
          });
        }
      }

      if (!lead) {
        const created = new WebLead({
          deviceId,
          firstSeenAt: now,
          lastSyncedAt: now,
          visitCount: 1,
          ...patch,
        });
        try {
          await created.save();
        } catch (e) {
          if (e && e.code === 11000) {
            lead = await WebLead.findOne({ deviceId });
            if (!lead) {
              throw e;
            }
            if (lead.lastSyncedAt) {
              const elapsedRetry = now.getTime() - lead.lastSyncedAt.getTime();
              if (elapsedRetry < SYNC_MS) {
                applyThrottledLeadCollect(lead, patch);
                await lead.save();
                return res.status(200).json({
                  accepted: false,
                  throttled: true,
                  syncIntervalMs: SYNC_MS,
                  nextAllowedAt: nextAllowedAt(lead.lastSyncedAt).toISOString(),
                  data: lead.toObject(),
                });
              }
            }
            Object.assign(lead, patch);
            lead.lastSyncedAt = now;
            lead.visitCount = (lead.visitCount || 0) + 1;
            if (patch.lifetimeOpenCount !== undefined) {
              lead.lifetimeOpenCount = Math.max(lead.lifetimeOpenCount || 0, patch.lifetimeOpenCount);
            }
            await lead.save();
            return res.status(200).json({
              accepted: true,
              created: false,
              syncIntervalMs: SYNC_MS,
              data: lead.toObject(),
            });
          }
          throw e;
        }
        return res.status(201).json({
          accepted: true,
          created: true,
          syncIntervalMs: SYNC_MS,
          data: created.toObject(),
        });
      }

      Object.assign(lead, patch);
      lead.lastSyncedAt = now;
      lead.visitCount = (lead.visitCount || 0) + 1;
      if (patch.lifetimeOpenCount !== undefined) {
        lead.lifetimeOpenCount = Math.max(lead.lifetimeOpenCount || 0, patch.lifetimeOpenCount);
      }
      await lead.save();

      return res.status(200).json({
        accepted: true,
        created: false,
        syncIntervalMs: SYNC_MS,
        data: lead.toObject(),
      });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error", details: error.message });
    }
  }
);

router.get(
  "/",
  requireAuth,
  [
    query("page").optional().isInt({ min: 1 }).toInt(),
    query("limit").optional().isInt({ min: 1, max: 100 }).toInt(),
    query("search").optional().isString().isLength({ max: 200 }).trim(),
    query("sortBy").optional().isString().trim(),
    query("sortOrder").optional().isIn(["asc", "desc"]),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: "Database unavailable" });
      }
      const page = req.query.page || 1;
      const limit = req.query.limit || 10;
      const skip = (page - 1) * limit;
      const filter = leadListFilter(req.query.search);
      const sort = buildSort(req.query.sortBy, req.query.sortOrder, LEAD_SORT_FIELDS, "updatedAt", "desc");

      const [total, data] = await Promise.all([
        WebLead.countDocuments(filter),
        WebLead.find(filter).sort(sort).skip(skip).limit(limit).lean(),
      ]);

      return res.json({
        data,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit) || 1,
        },
      });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error", details: error.message });
    }
  }
);

router.get(
  "/count",
  requireAuth,
  [query("search").optional().isString().isLength({ max: 200 }).trim(), sendValidationError],
  async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: "Database unavailable" });
      }
      const filter = leadListFilter(req.query.search);
      const total = await WebLead.countDocuments(filter);
      return res.json({ total });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error", details: error.message });
    }
  }
);

router.get(
  "/:id",
  requireAuth,
  [
    param("id")
      .custom((value) => mongoose.Types.ObjectId.isValid(value))
      .withMessage("Invalid lead id"),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({ error: "Database unavailable" });
      }
      const lead = await WebLead.findById(req.params.id).lean();
      if (!lead) {
        return res.status(404).json({ error: "Lead not found" });
      }
      return res.json({ data: lead });
    } catch (error) {
      return res.status(500).json({ error: "Internal server error", details: error.message });
    }
  }
);

module.exports = router;
