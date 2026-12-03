const rateLimit = require("express-rate-limit");

// Limit staff registration requests
const registerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Too many registration requests. Try again later.",
  },
});

// Limit staff login requests
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Too many login requests. Try again later.",
  },
});

// Limit OTP verification requests
const verifyOtpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    message: "Too many verification requests. Try again later.",
  },
});

module.exports = {
  registerLimiter,
  loginLimiter,
  verifyOtpLimiter,
};