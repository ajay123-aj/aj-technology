const express = require("express");
const emailEditorLeadsRouter = require("./emailEditorLeads");
const emailEditorContactsRouter = require("./emailEditorContacts");

const router = express.Router();

router.get("/health", (_req, res) => {
  res.json({ module: "aj-email-editor", status: "ok" });
});

router.use("/leads", emailEditorLeadsRouter);
router.use("/contacts", emailEditorContactsRouter);

module.exports = router;
