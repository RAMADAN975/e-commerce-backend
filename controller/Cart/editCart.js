const resToFront = require("../../helpers/resToFront");
const cartSchema = require("../../models/cart_model");

const editCart = async (req, res) => {
  try {
    const userID = req.user._id || req.user.id;
    const { productID, quantity } = req.body;

    const cart = await cartSchema.findOne({ user: userID });

    if (!cart) {
      return res.status(404).json(resToFront(404, "Cart not found", null));
    }

    const productCart = cart.products.find((item) =>
      item.product.equals(productID),
    );

    if (!productCart) {
      return res
        .status(404)
        .json(resToFront(404, "product not found in cart", null));
    }

    productCart.quantity = quantity;

    await cart.save();
    return res
      .status(200)
      .json(resToFront(200, "Cart updated successfully", cart));
  } catch (err) {
    return res.status(500).json(resToFront(500, "Update failed", null));
  }
};

module.exports = editCart;
