const getSuperAdminEmail = require("../config/superAdmin");

const superAdminMiddleware = (req, res, next) => {
  const superAdminEmail = getSuperAdminEmail();

  if (
    !superAdminEmail ||
    !req.staff?.email ||
    req.staff.email.toLowerCase() !== superAdminEmail
  ) {
    return res.status(403).json({
      message: "Super Admin access denied",
    });
  }

  next();
};

module.exports = superAdminMiddleware;