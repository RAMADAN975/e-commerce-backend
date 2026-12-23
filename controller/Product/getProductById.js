const productSchema = require("../../models/product_model");
const resToFront = require("../../helpers/resToFront");

const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const getproduct = await productSchema.findById(id);

    if (!getproduct) {
      return res.status(404).json(resToFront(404, "product not found", null));
    }

    return res
      .status(200)
      .json(resToFront(200, "Get product success", getproduct));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = getProductById;
