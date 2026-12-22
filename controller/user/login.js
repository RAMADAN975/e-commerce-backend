const userSchema = require("../../models/user/user_model");
const jwt = require("jsonwebtoken");
const crypt = require("bcrypt");
const resToFront = require("../../helpers/resToFront");

const login = async (req, res) => {
  try {
    const { email, password, name, phone } = req.body;

    const checkUser = await userSchema.findOne({ email });
    if (!checkUser) {
      return res.status(400).json(resToFront(400, "check your email"));
    }

    const authPassword = await crypt.compare(password, checkUser.password);

    if (!authPassword) {
      return res.status(400).json(resToFront(400, "failed"));
    }

    const secret_key = process.env.SECRET;

    const jwtToken = jwt.sign(
      {
        name: checkUser.name,
        email: checkUser.email,
        role: checkUser.role,
        phone: checkUser.phone,
        id: checkUser._id,
      },
      secret_key,
    );

    return res
      .status(200)
      .json(resToFront(200, "Login success", { token: jwtToken }));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message));
  }
};

module.exports = login;
