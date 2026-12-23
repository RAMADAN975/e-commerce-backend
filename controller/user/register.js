const userSchema = require("../../models/user_model");
const crypt = require("bcrypt");

const resToFront = require("../../helpers/resToFront");

const register = async (req, res) => {
  try {
    const { name, email, password, phone, address, role } = req.body;

    const checkUser = await userSchema.findOne({ email });

    if (checkUser) {
      return res.status(400).json(resToFront(400, "check your email", null));
    }

    if (!name) {
      return res
        .status(400)
        .json(resToFront(400, "name field is  required", null));
    }

    if (!email) {
      return res
        .status(400)
        .json(resToFront(400, "email field is  required", null));
    }
    if (!password) {
      return res.json(resToFront(400, "password field is  required", null));
    }
    if (!phone) {
      return res
        .status(400)
        .json(resToFront(400, "phone field is  required", null));
    }

    const hashedPassword = await crypt.hash(password, 8);

    const user = await userSchema.create({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      role,
    });

    return res.status(201).json(resToFront(201, "register success", user));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = register;
