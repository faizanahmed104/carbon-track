const { createUserRole } = require("../../helpers/createUserRole");
const RoleModel = require("../../models/roles");

exports.addRole = async (req, res) => {
  const { name, description, permissions } = req.body;
  try {
    // Check if role already exists
    const roleExist = await RoleModel.findOne({ name: name.toLowerCase() });
    if (roleExist) {
      return res
        .status(400)
        .json({ message: "Role already exists. Please change the role name!" });
    }

    // Create new role
    const newRole = new RoleModel({
      name: name.toLowerCase(),
      description,
      permissions,
      role: createUserRole(name),
    });

    await newRole.save();
    return res
      .status(200)
      .json({ message: "Role is Created Successfully!", newRole });
  } catch (error) {
    console.error(error);
    message = "Role creation Failed, Please try again!";
    return res.status(500).json({ message });
  }
};

exports.getRole = async (req, res) => {
  let message = "Roles fetched successfully!";
  let status = 200;
  let roles = [];

  // Extract pagination parameters from query
  const filtered = req.query.filtered || "false";
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;

  try {
    if (filtered === "true") {
      roles = await RoleModel.find({})
        .sort({ _id: sortOrder })
        .skip(skip)
        .limit(limit);
    } else {
      roles = await RoleModel.find({}).sort({ _id: sortOrder });
    }
    const totalRoles = await RoleModel.countDocuments();
    const totalPages = Math.ceil(totalRoles / limit);

    return res.status(status).json({
      roles,
      message,
      page,
      totalPages,
      totalRoles,
    });
  } catch (error) {
    console.error(error);
    message = "Roles fetching Failed, Please try again!";
    status = 500;
  }

  return res.status(status).json({ roles, message });
};

exports.updateRole = async (req, res) => {
  const { roleId } = req.params; // Role ID to update
  const { name, description, permissions } = req.body;

  try {
    // Check if the role exists
    const role = await RoleModel.findById(roleId);
    if (!role) {
      return res.status(404).json({ message: "Role not found!" });
    }

    // Check if the new name already exists (if name is being updated)
    if (name && name.toLowerCase() !== role.name) {
      const roleExist = await RoleModel.findOne({ name: name.toLowerCase() });
      if (roleExist) {
        return res
          .status(400)
          .json({
            message:
              "Role name already exists. Please choose a different name!",
          });
      }
    }

    // Update the role
    role.name = name ? name.toLowerCase() : role.name;
    role.description = description || role.description;
    role.permissions = permissions || role.permissions;

    await role.save();

    return res
      .status(200)
      .json({ message: "Role updated successfully!", updatedRole: role });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Role update failed. Please try again!" });
  }
};

exports.deleteRole = async (req, res) => {
  const { roleId } = req.params; // Role ID to delete

  try {
    // Check if the role exists
    const role = await RoleModel.findById(roleId);
    if (!role) {
      return res.status(404).json({ message: "Role not found!" });
    }

    // Delete the role
    await RoleModel.findByIdAndDelete(roleId);

    return res.status(200).json({ message: "Role deleted successfully!" });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ message: "Role deletion failed. Please try again!" });
  }
};
