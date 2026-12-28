const express = require("express");
const checkAuth = require("../middleware/checkAuth");
const createCart = require("../controller/Cart/createCart");
const addToCart = require("../controller/Cart/AddToCart");

const router = express.Router();

router.post("/create", checkAuth, createCart);
router.post("/addToCart", checkAuth, addToCart);

module.exports = router;
