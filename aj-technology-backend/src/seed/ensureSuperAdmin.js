const Admin = require("../models/Admin");

async function ensureSuperAdmin() {
  const exists = await Admin.exists({ role: "super_admin" });
  if (exists) {
    return;
  }

  const email = (process.env.SUPER_ADMIN_EMAIL || "superadmin@example.com").toLowerCase().trim();
  const password = process.env.SUPER_ADMIN_PASSWORD || "ChangeMe123!";
  const mobile = (process.env.SUPER_ADMIN_MOBILE || "9999999999").trim();

  await Admin.create({
    name: "Super Admin",
    email,
    mobile,
    password,
    role: "super_admin",
    isActive: true,
  });

  console.log(`Default super admin created: ${email} (change password via env or update API)`);
}

module.exports = { ensureSuperAdmin };
