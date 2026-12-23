const jwt = require("jsonwebtoken");
const resToFront = require("../helpers/resToFront");

const checkAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json(resToFront(401, "Token required", null));
    }

    const secret = process.env.SECRET;

    const decodeUser = jwt.verify(token, secret);

    req.user = decodeUser;
    next();
  } catch (err) {
    return res
      .status(500)
      .json(resToFront(500, "Invalid or expired token", null));
  }
};

module.exports = checkAuth;
