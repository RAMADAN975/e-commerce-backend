const resToFront = require("../../helpers/resToFront");
const productSchema = require("../../models/product_model");

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const del = await productSchema.findByIdAndDelete(id);

    if (!del) {
      return res.status(401).json(resToFront(401, "data not found", null));
    }

    return res.status(200).json(resToFront(200, "deleted Success", null));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = deleteProduct;
