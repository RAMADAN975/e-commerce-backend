const express = require("express");
const checkAuth = require("../middleware/checkAuth");
const checkRole = require("../middleware/checkRole");
const createCart = require("../controller/Cart/createCart");
const addToCart = require("../controller/Cart/AddToCart");
const editCart = require("../controller/Cart/editCart");
const removeOneItemFromCart = require("../controller/Cart/removeOneItem");
const clearCart = require("../controller/Cart/clearCart");

const router = express.Router();

router.post("/create", checkAuth, createCart);
router.post("/addToCart", checkAuth, addToCart);
router.patch("/edit/:id", checkAuth, checkRole, editCart);
router.delete("/removeOneItem/:id", checkAuth, removeOneItemFromCart);
router.delete("/clearCart", checkAuth, clearCart);

module.exports = router;
