const Cart = require("../../models/cart_model");
const resToFront = require("../../helpers/resToFront");

const createCart = async (req, res) => {
  try {
    const userID = req.user.id || req.user._id;

    const cart = await Cart.findOne({ user: userID });

    if (cart) {
      return res.status(403).json(resToFront(403, "Cart already exists", null));
    }

    const newCart = await Cart.create({
      user: userID,
      products: [],
    });

    return res.status(201).json(resToFront(201, "Cart created", newCart));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = createCart;
