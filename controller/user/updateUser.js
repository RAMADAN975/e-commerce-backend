const userSchema = require("../../models/user_model");
const resToFront = require("../../helpers/resToFront");

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const update = await userSchema.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!update) {
      return res.status(404).json(resToFront(404, " Updated failed", null));
    }
    return res
      .status(200)
      .json(resToFront(200, "updated successfully", update));
  } catch (err) {
    return res.status(500).json(resToFront(500, err.message, null));
  }
};

module.exports = updateUser;
