const resToFront = require("../../helpers/resToFront");
const cartSchema = require("../../models/cart_model");

const removeOneItemFromCart = async (req, res) => {
  try {
    const userID = req.user._id || req.user.id;
    const { productID } = req.params;

    const cart = await cartSchema.findOne({ user: userID });

    if (!cart) {
      return res.status(404).json(resToFront(404, "Cart not found", null));
    }

    const removeCart = cart.products.filter(
      (item) => !item.product.equals(productID),
    );

    if (!removeCart) {
      return res
        .status(404)
        .json(resToFront(404, "product not found in cart", null));
    }

    cart.products = removeCart;

    await cart.save();

    return res.status(200).json(resToFront(200, "product removed", cart));
  } catch (err) {
    return res.status(500).json(resToFront(500, "delete failed", null));
  }
};

module.exports = removeOneItemFromCart;
