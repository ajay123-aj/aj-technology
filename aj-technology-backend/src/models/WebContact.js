const { mongoose } = require("../db/connectDb");

const webContactSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 200 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 320 },
    phone: { type: String, trim: true, default: "", maxlength: 40 },
    subject: { type: String, trim: true, default: "", maxlength: 500 },
    message: { type: String, required: true, trim: true, maxlength: 10000 },
    pageUrl: { type: String, trim: true, default: "" },
    ip: { type: String, trim: true, default: "" },
    userAgent: { type: String, trim: true, default: "" },
    extra: { type: mongoose.Schema.Types.Mixed, default: {} },
  },
  {
    timestamps: true,
    versionKey: false,
    collection: "web_contacts",
  }
);

const WebContact = mongoose.models.WebContact || mongoose.model("WebContact", webContactSchema);

module.exports = WebContact;
