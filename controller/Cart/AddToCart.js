const resToFront = require("../../helpers/resToFront");
const cartSchema = require("../../models/cart_model");
const Product = require("../../models/product_model");

const addToCart = async (req, res) => {
  try {
    const { productID, quantity } = req.body;
    const userID = req.user.id || req.user._id;

    const productCart = await Product.findById(productID);

    if (!productCart) {
      return res.status(404).json(resToFront(404, "Product not found", null));
    }

    const cart = await cartSchema.findOne({ user: userID });

    if (!cart) {
      return res.status(404).json(resToFront(404, "Cart not found", null));
    }

    const item = cart.products.find((product) =>
      product.product.equals(productID),
    );

    if (item) {
      item.quantity++;
    } else {
      cart.products.push({
        product: productID,
        quantity: 1,
      });
    }

    await cart.save();

    return res.status(200).json(resToFront(200, "Added successfully", cart));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = addToCart;
