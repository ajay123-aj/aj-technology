const express = require("express");
const webLeadsRouter = require("./webLeads");
const webContactsRouter = require("./webContacts");
const blogsRouter = require("./blogs");

const router = express.Router();

router.get("/health", (_req, res) => {
  res.json({ module: "aj-web", status: "ok" });
});

router.use("/leads", webLeadsRouter);
router.use("/contacts", webContactsRouter);
router.use("/blogs", blogsRouter);

module.exports = router;
