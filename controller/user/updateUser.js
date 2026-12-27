const userSchema = require("../../models/user_model");
const resToFront = require("../../helpers/resToFront");
const bcrypt = require("bcrypt");

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { password, ...updateData } = req.body;

    if (password !== undefined) {
      if (typeof password !== "string" || password.trim() === "") {
        return res.status(400).json(resToFront(400, "Invalid password", null));
      }

      const hashed = await bcrypt.hash(password, 8);
      updateData.password = hashed;
    }
    const update = await userSchema.findByIdAndUpdate(id, updateData, {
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
