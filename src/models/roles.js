const mongoose = require("mongoose");

const RoleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    permissions: {
      type: Array,
      required: true,
    },
    description: {
      type: String,
      required: false,
    },
    role: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const RoleModel = mongoose.model("role", RoleSchema);
module.exports = RoleModel;
