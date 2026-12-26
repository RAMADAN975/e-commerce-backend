const express = require("express");
const register = require("../controller/Auth/register");
const login = require("../controller/Auth/login");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);

module.exports = router;
