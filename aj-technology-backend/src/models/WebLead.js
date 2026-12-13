const { mongoose } = require("../db/connectDb");

const webLeadSchema = new mongoose.Schema(
  {
    deviceId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true,
      minlength: 4,
      maxlength: 512,
    },

    /** Number of POST /collect calls for this deviceId (includes throttled pings). */
    visitCount: { type: Number, default: 0 },

    /** Last time server accepted a full update (not throttled). */
    lastSyncedAt: { type: Date },

    firstSeenAt: { type: Date },

    // Geo (from client geolocation or future GeoIP)
    latitude: { type: Number },
    longitude: { type: Number },
    locationAccuracy: { type: Number },

    // Network
    ip: { type: String, trim: true },
    forwardedFor: { type: String, trim: true },

    // Raw + parsed UA
    userAgent: { type: String, trim: true },
    browserName: { type: String, trim: true },
    browserVersion: { type: String, trim: true },
    engineName: { type: String, trim: true },
    engineVersion: { type: String, trim: true },
    osName: { type: String, trim: true },
    osVersion: { type: String, trim: true },
    deviceVendor: { type: String, trim: true },
    deviceModel: { type: String, trim: true },
    deviceType: { type: String, trim: true },
    cpuArchitecture: { type: String, trim: true },

    // Display / locale
    language: { type: String, trim: true },
    languages: [{ type: String, trim: true }],
    timezone: { type: String, trim: true },
    screenWidth: { type: Number },
    screenHeight: { type: Number },
    colorDepth: { type: Number },
    pixelRatio: { type: Number },
    viewportWidth: { type: Number },
    viewportHeight: { type: Number },

    // Page / attribution
    referrer: { type: String, trim: true },
    pageUrl: { type: String, trim: true },

    // Push
    fcmToken: { type: String, trim: true },
    fcmPermissionGranted: { type: Boolean, default: false },

    /**
     * Optional: client increments in localStorage on each tab open; send on sync.
     * Server keeps max(previous, reported) to approximate “how many opens”.
     */
    lifetimeOpenCount: { type: Number, default: 0 },

    extra: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const WebLead = mongoose.models.WebLead || mongoose.model("WebLead", webLeadSchema);

module.exports = WebLead;
