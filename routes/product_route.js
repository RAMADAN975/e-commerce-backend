const express = require("express");
const createProducts = require("../controller/Product/create_product");
const upload = require("../middleware/multer");
const getAllProducts = require("../controller/Product/getAllProducts");
const getProductById = require("../controller/Product/getProductById");
const updateProduct = require("../controller/Product/updateProduct");

const router = express.Router();

router.post("/", upload.single("images"), createProducts);
router.get("/getAll", getAllProducts);
router.get("/:id", getProductById);
router.patch("/:id", updateProduct);

module.exports = router;
