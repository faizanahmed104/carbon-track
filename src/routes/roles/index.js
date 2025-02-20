const express = require("express");
const manageRolesController = require("../../controllers/role");

const router = express.Router();

// Route to read the Excel file for scopes Data
router.get("/get", manageRolesController.getRole);
router.post("/add", manageRolesController.addRole);
router.put("/update/:roleId", manageRolesController.updateRole);
router.delete("/delete/:roleId", manageRolesController.deleteRole);

module.exports = router;
