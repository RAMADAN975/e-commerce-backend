const productSchema = require("../../models/product_model");
const resToFront = require("../../helpers/resToFront");

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const update = await productSchema.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!update) {
      return res.status(404).json(resToFront(404, "data not found", null));
    }

    return res.status(200).json(resToFront(200, "Updated Success", update));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = updateProduct;
