const resToFront = require("../../helpers/resToFront");
const cartSchema = require("../../models/cart_model");

const clearCart = async (req, res) => {
  try {
    const userID = req.user.id || req.user._id;

    const cart = await cartSchema.findOne({ user: userID });

    if (!cart) {
      return res.status(404).json(resToFront(404, "Cart not found", null));
    }

    cart.products = [];

    await cart.save();

    return res
      .status(200)
      .json(resToFront(200, "Cart cleared successfully", cart));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = clearCart;
