const userSchema = require("../../models/user_model");
const resToFront = require("../../helpers/resToFront");

const getSingleUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userSchema.findById(id);

    if (!user) {
      return res.status(404).json(resToFront(404, " user not found", null));
    }
    return res.status(200).json(resToFront(200, "user found ", user));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = getSingleUser;
