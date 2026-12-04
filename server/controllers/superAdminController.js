const mongoose = require("mongoose");
const AllowedStaff = require("../models/AllowedStaff");
const Staff = require("../models/Staff");
const PendingStaff = require("../models/PendingStaff");
const LoginOtp = require("../models/loginOtp");
const getSuperAdminEmail = require("../config/superAdmin");

// Get all authorized faculty
exports.getFaculty = async (req, res) => {
  try {
    const faculty = await AllowedStaff.find()
      .sort({ createdAt: -1 })
      .lean();

    const facultyList = faculty.map((staff) => ({
      ...staff,
      isSuperAdmin: staff.email === req.staff.email,
    }));

    res.status(200).json(facultyList);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch faculty",
    });
  }
};

// Authorize new faculty
exports.authorizeFaculty = async (req, res) => {
  try {
    const email = req.body.email?.trim().toLowerCase();

    // Check if email is provided
    if (!email) {
      return res.status(400).json({
        message: "Email is required",
      });
    }

    // Validate email format
    const parts = email.split("@");

    if (
      parts.length !== 2 ||
      parts[0] === "" ||
      !parts[1].includes(".") ||
      parts[1].startsWith(".") ||
      parts[1].endsWith(".") ||
      email.includes(" ")
    ) {
      return res.status(400).json({
        message: "Invalid email format",
      });
    }

    const existing = await AllowedStaff.findOne({ email });

    if (existing) {
      return res.status(409).json({
        message: "Faculty email is already authorized",
      });
    }

    // Check if faculty has already registered
    const existingStaff = await Staff.findOne({
      email,
      isVerified: true,
    });

    // Authorize faculty email
    const faculty = await AllowedStaff.create({
      email,
      registered: existingStaff ? true : false,
    });

    res.status(201).json({
      message: "Faculty authorized successfully",
      faculty,
    });
  } catch (error) {
    console.error("Authorize faculty error:", error);
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Faculty email is already authorized",
      });
    }

    res.status(500).json({
      message: "Failed to authorize faculty",
    });
  }
};

// Revoke faculty access and reset registration
exports.revokeFaculty = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    await session.withTransaction(async () => {
      const faculty = await AllowedStaff.findById(
        req.params.id
      ).session(session);

      if (!faculty) {
        const error = new Error("Faculty not found");
        error.status = 404;
        throw error;
      }

      // Prevent Super Admin from revoking own access
      if (faculty.email === getSuperAdminEmail()) {
        const error = new Error(
          "Cannot revoke Super Admin access"
        );
        error.status = 403;
        throw error;
      }

      const email = faculty.email;

      // Remove existing staff account
      await Staff.deleteOne({ email }, { session });

      // Remove pending registration OTP
      await PendingStaff.deleteOne({ email }, { session });

      // Remove pending login OTP
      await LoginOtp.deleteOne({ email }, { session });

      // Remove faculty authorization
      await faculty.deleteOne({ session });
    });

    res.status(200).json({
      message: "Faculty access revoked successfully",
    });

  } catch (error) {
    console.error("Revoke faculty error:", error);

    res.status(error.status || 500).json({
      message: error.status
        ? error.message
        : "Failed to revoke faculty access",
    });

  } finally {
    await session.endSession();
  }
};