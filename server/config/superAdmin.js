const getSuperAdminEmail = () =>
  process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();

module.exports = getSuperAdminEmail;
