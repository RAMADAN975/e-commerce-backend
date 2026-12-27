const resToFront = require("../helpers/resToFront");

const checkRole = async (req, res, next) => {
  if (req.user && req.user.role == "admin") {
    next();
  } else {
    return res
      .status(403)
      .json(resToFront(403, "Access denied. Admin only", null));
  }
};

module.exports = checkRole;
