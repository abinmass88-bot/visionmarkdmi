const ApiError = require("../utils/apiError");

const authorizeRoles = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new ApiError(401, "Authentication required"));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(
        new ApiError(
          403,
          `Forbidden: Role '${req.user.role}' does not have permission to access this resource`
        )
      );
    }

    next();
  };
};

module.exports = { authorizeRoles };
