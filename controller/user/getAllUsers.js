const userSchema = require("../../models/user_model");
const resToFront = require("../../helpers/resToFront");

const getAllUsers = async (req, res) => {
  try {
    const getAll = await userSchema.find({});

    return res.status(200).json(resToFront(200, "data found", getAll));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = getAllUsers;
