const userSchema = require("../../models/user/user_model");
const crypt = require("bcrypt");

const resToFront = require("../../helpers/resToFront");

const register = async (req, res) => {
  try {
    const { name, email, password, phone, address } = req.body;

    const checkUser = await userSchema.findOne({ email });

    if (checkUser) {
      return res.status(400).json(resToFront(400, "check your email"));
    }

    if (!name || !email || !password || !phone) {
      return res.status(400).json(resToFront(400, "All fields required"));
    }

    const hashedPassword = await crypt.hash(password, 8);

    const user = await userSchema.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
    });

    return res.status(201).json(resToFront(201, "register success", user));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = register;
