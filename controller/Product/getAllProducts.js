const productSchema = require("../../models/product_model");
const resToFront = require("../../helpers/resToFront");

const getAllProducts = async (req, res) => {
  try {
    const getAll = await productSchema.find({});

    return res.status(200).json(resToFront(200, "data found success", getAll));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = getAllProducts;
