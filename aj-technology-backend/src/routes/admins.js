const express = require("express");
const jwt = require("jsonwebtoken");
const { body, param, query, validationResult } = require("express-validator");
const { mongoose } = require("../db/connectDb");
const Admin = require("../models/Admin");
const { requireAuth, requireSuperAdmin } = require("../middleware/auth");
const { buildSort, adminListFilter, ADMIN_SORT_FIELDS } = require("../utils/listQuery");

const router = express.Router();

function sendValidationError(req, res, next) {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }

  return res.status(400).json({
    error: "Validation failed",
    details: errors.array(),
  });
}

function handleServerError(res, error) {
  return res.status(500).json({
    error: "Internal server error",
    details: error.message,
  });
}

function signToken(adminDoc) {
  const secret = process.env.JWT_SECRET;
  const expiresIn = process.env.JWT_EXPIRES_IN || "7d";
  return jwt.sign(
    {
      email: adminDoc.email,
      role: adminDoc.role,
    },
    secret,
    { subject: String(adminDoc._id), expiresIn }
  );
}

router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("password").isString().notEmpty().withMessage("Password is required"),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      const secret = process.env.JWT_SECRET;
      if (!secret) {
        return res.status(500).json({ error: "Server misconfiguration: JWT_SECRET is not set" });
      }

      const { email, password } = req.body;
      const admin = await Admin.findOne({ email });
      if (!admin) {
        return res.status(401).json({ error: "Invalid email or password" });
      }
      if (!admin.isActive) {
        return res.status(403).json({ error: "Account is disabled" });
      }

      const ok = await admin.comparePassword(password);
      if (!ok) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      const token = signToken(admin);
      return res.json({
        message: "Login successful",
        token,
        data: admin.toJSON(),
      });
    } catch (error) {
      return handleServerError(res, error);
    }
  }
);

router.use(requireAuth);

router.get(
  "/",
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
      const page = req.query.page || 1;
      const limit = req.query.limit || 10;
      const skip = (page - 1) * limit;
      const filter = adminListFilter(req.query.search);
      const sort = buildSort(req.query.sortBy, req.query.sortOrder, ADMIN_SORT_FIELDS, "createdAt", "desc");

      const [total, admins] = await Promise.all([
        Admin.countDocuments(filter),
        Admin.find(filter, "-password").sort(sort).skip(skip).limit(limit).lean(),
      ]);

      return res.json({
        data: admins,
        pagination: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit) || 1,
        },
      });
    } catch (error) {
      return handleServerError(res, error);
    }
  }
);

router.post(
  "/",
  requireSuperAdmin,
  [
    body("email").isEmail().withMessage("Valid email is required").normalizeEmail(),
    body("mobile")
      .isString()
      .trim()
      .isLength({ min: 8, max: 20 })
      .withMessage("Valid mobile is required"),
    body("password")
      .isString()
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("name").optional().isString().trim(),
    body("role").optional().isString().trim().isIn(["admin", "super_admin"]),
    body("isActive").optional().isBoolean(),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      const { email, mobile, password, name, role, isActive } = req.body;

      const exists = await Admin.findOne({ email });
      if (exists) {
        return res.status(409).json({ error: "Admin with this email already exists" });
      }

      const admin = await Admin.create({
        email,
        mobile,
        password,
        name,
        role: role || "admin",
        isActive,
      });

      return res.status(201).json({
        message: "Admin created successfully",
        data: admin.toJSON(),
      });
    } catch (error) {
      return handleServerError(res, error);
    }
  }
);

const patchableFields = ["email", "mobile", "password", "name", "role", "isActive"];

function requirePatchBody(req, res, next) {
  const hasField = patchableFields.some((key) => req.body[key] !== undefined);
  if (!hasField) {
    return res.status(400).json({ error: "Provide at least one field to update" });
  }
  return next();
}

router.patch(
  "/:id",
  [
    param("id")
      .custom((value) => mongoose.Types.ObjectId.isValid(value))
      .withMessage("Invalid admin id"),
    requirePatchBody,
    body("email").optional().isEmail().normalizeEmail(),
    body("mobile")
      .optional()
      .isString()
      .trim()
      .isLength({ min: 8, max: 20 })
      .withMessage("Valid mobile is required"),
    body("password")
      .optional()
      .isString()
      .isLength({ min: 6 })
      .withMessage("Password must be at least 6 characters"),
    body("name").optional().isString().trim(),
    body("role").optional().isString().trim().isIn(["admin", "super_admin"]),
    body("isActive").optional().isBoolean(),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      const targetId = req.params.id;
      const isSelf = req.admin.id === targetId;
      const isSuper = req.admin.role === "super_admin";

      if (!isSuper && !isSelf) {
        return res.status(403).json({ error: "You can only update your own profile" });
      }

      const admin = await Admin.findById(targetId);
      if (!admin) {
        return res.status(404).json({ error: "Admin not found" });
      }

      const { email, mobile, password, name, role, isActive } = req.body;

      if (email !== undefined) {
        const taken = await Admin.findOne({ email, _id: { $ne: targetId } });
        if (taken) {
          return res.status(409).json({ error: "Another admin already uses this email" });
        }
        admin.email = email;
      }
      if (mobile !== undefined) admin.mobile = mobile;
      if (name !== undefined) admin.name = name;
      if (isActive !== undefined && isSuper) {
        admin.isActive = isActive;
      }
      if (isActive !== undefined && !isSuper && isSelf) {
        return res.status(403).json({ error: "Only super admin can change account active status" });
      }

      if (role !== undefined) {
        if (!isSuper) {
          return res.status(403).json({ error: "Only super admin can change roles" });
        }
        if (admin.role === "super_admin" && role !== "super_admin") {
          const otherSupers = await Admin.countDocuments({
            role: "super_admin",
            _id: { $ne: admin._id },
          });
          if (otherSupers === 0) {
            return res.status(400).json({ error: "Cannot demote the last super admin" });
          }
        }
        admin.role = role;
      }

      if (password !== undefined) {
        admin.password = password;
      }

      await admin.save();

      return res.json({
        message: "Admin updated successfully",
        data: admin.toJSON(),
      });
    } catch (error) {
      return handleServerError(res, error);
    }
  }
);

router.get(
  "/:id",
  [
    param("id")
      .custom((value) => mongoose.Types.ObjectId.isValid(value))
      .withMessage("Invalid admin id"),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      const isSuper = req.admin.role === "super_admin";
      const isSelf = req.admin.id === req.params.id;
      if (!isSuper && !isSelf) {
        return res.status(403).json({ error: "You can only view your own profile" });
      }

      const admin = await Admin.findById(req.params.id, "-password").lean();
      if (!admin) {
        return res.status(404).json({ error: "Admin not found" });
      }

      return res.json({ data: admin });
    } catch (error) {
      return handleServerError(res, error);
    }
  }
);

router.delete(
  "/:id",
  requireSuperAdmin,
  [
    param("id")
      .custom((value) => mongoose.Types.ObjectId.isValid(value))
      .withMessage("Invalid admin id"),
    sendValidationError,
  ],
  async (req, res) => {
    try {
      const admin = await Admin.findById(req.params.id);
      if (!admin) {
        return res.status(404).json({ error: "Admin not found" });
      }

      if (admin.role === "super_admin") {
        const count = await Admin.countDocuments({ role: "super_admin" });
        if (count <= 1) {
          return res.status(400).json({ error: "Cannot delete the last super admin" });
        }
      }

      await Admin.findByIdAndDelete(req.params.id);
      return res.json({ message: "Admin deleted successfully" });
    } catch (error) {
      return handleServerError(res, error);
    }
  }
);

module.exports = router;
