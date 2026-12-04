const rateLimit = require("express-rate-limit");

const createLimiter = (message) =>
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message },
  });

// Limit staff registration requests
const registerLimiter = createLimiter(
  "Too many registration requests. Try again later."
);

// Limit staff login requests
const loginLimiter = createLimiter(
  "Too many login requests. Try again later."
);

// Limit OTP verification requests
const verifyOtpLimiter = createLimiter(
  "Too many verification requests. Try again later."
);

module.exports = {
  registerLimiter,
  loginLimiter,
  verifyOtpLimiter,
};