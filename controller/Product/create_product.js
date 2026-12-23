const productSchema = require("../../models/product_model");
const resToFront = require("../../helpers/resToFront");

const createProducts = async (req, res) => {
  try {
    const { title, price, description, category, role, stock } = req.body;
    const images = req.file.path;

    if (!title) {
      return res
        .status(400)
        .json(resToFront(400, "title field is  required", null));
    }

    if (!price) {
      return res
        .status(400)
        .json(resToFront(400, "price field is  required", null));
    }
    if (!description) {
      return res.json(resToFront(400, "description field is  required", null));
    }
    if (!category) {
      return res
        .status(400)
        .json(resToFront(400, "category field is  required", null));
    }
    if (!images) {
      return res
        .status(400)
        .json(resToFront(400, "images field is  required", null));
    }
    if (!stock) {
      return res
        .status(400)
        .json(resToFront(400, "stock field is  required", null));
    }

    const newProduct = await productSchema.create({
      title,
      price,
      description,
      category,
      images,
      role,
      stock,
    });

    return res.status(200).json(resToFront(200, "Added success", newProduct));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = createProducts;
