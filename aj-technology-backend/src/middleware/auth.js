const jwt = require("jsonwebtoken");

function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Authorization required" });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return res.status(500).json({ error: "Server misconfiguration: JWT_SECRET is not set" });
  }

  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, secret);
    req.admin = {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
    return next();
  } catch {
    return res.status(401).json({ error: "Invalid or expired token" });
  }
}

function requireSuperAdmin(req, res, next) {
  if (req.admin.role !== "super_admin") {
    return res.status(403).json({ error: "Super admin access required" });
  }
  return next();
}

module.exports = { requireAuth, requireSuperAdmin };
