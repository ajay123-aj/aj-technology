const { mongoose } = require("../db/connectDb");

/** Same fields as WebLead; stored in collection `email_editor_leads`. */
const emailEditorLeadSchema = new mongoose.Schema(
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
    lastSyncedAt: { type: Date },
    firstSeenAt: { type: Date },
    latitude: { type: Number },
    longitude: { type: Number },
    locationAccuracy: { type: Number },
    ip: { type: String, trim: true },
    forwardedFor: { type: String, trim: true },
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
    language: { type: String, trim: true },
    languages: [{ type: String, trim: true }],
    timezone: { type: String, trim: true },
    screenWidth: { type: Number },
    screenHeight: { type: Number },
    colorDepth: { type: Number },
    pixelRatio: { type: Number },
    viewportWidth: { type: Number },
    viewportHeight: { type: Number },
    referrer: { type: String, trim: true },
    pageUrl: { type: String, trim: true },
    fcmToken: { type: String, trim: true },
    fcmPermissionGranted: { type: Boolean, default: false },
    lifetimeOpenCount: { type: Number, default: 0 },
    extra: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "email_editor_leads",
  }
);

const EmailEditorLead =
  mongoose.models.EmailEditorLead || mongoose.model("EmailEditorLead", emailEditorLeadSchema);

module.exports = EmailEditorLead;
