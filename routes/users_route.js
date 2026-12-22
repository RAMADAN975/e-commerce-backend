const express = require("express");
const register = require("../controller/user/register");
const login = require("../controller/user/login");
const getAllUsers = require("../controller/user/getAllUsers");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/getAll", getAllUsers);

module.exports = router;
