const express = require("express");
const createProducts = require("../controller/Product/create_product");
const upload = require("../middleware/multer");
const getAllProducts = require("../controller/Product/getAllProducts");
const getProductById = require("../controller/Product/getProductById");
const updateProduct = require("../controller/Product/updateProduct");
const deleteProduct = require("../controller/Product/deleteProduct");
const checkAuth = require("../middleware/checkAuth");
const checkRole = require("../middleware/checkRole");

const router = express.Router();

router.post("/add", upload.single("images"), createProducts);
router.get("/getAll", getAllProducts);
router.get("/getSingle/:id", getProductById);
router.patch("/edit/:id", checkAuth, checkRole, updateProduct);
router.delete("/delete:id", checkAuth, checkRole, deleteProduct);

module.exports = router;
