const express = require("express");
const getAllUsers = require("../controller/user/getAllUsers");
const checkAuth = require("../middleware/checkAuth");
const checkRole = require("../middleware/checkRole");
const getSingleUser = require("../controller/user/getSingleUser");
const updateUser = require("../controller/user/updateUser");
const fakeDeleteUser = require("../controller/user/fakeDeleteUser");

const router = express.Router();

router.get("/getAll", checkAuth, checkRole, getAllUsers);
router.get("/getSingle/:id", checkAuth, getSingleUser);
router.put("/update/:id", checkAuth, checkRole, updateUser);
router.patch("/delete/:id", checkAuth, checkRole, fakeDeleteUser);

module.exports = router;
