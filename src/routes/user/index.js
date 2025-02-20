const express = require("express");
const router = express.Router();
const userController = require("../../controllers/user");

router.get("/", (req, res) => {
  res.send("list of users");
});
router.get("/all", userController.getAllUsers);
router.post("/logout", userController.logout);
router.post("/signin", userController.signin);
router.post("/signup", userController.signup);
router.post("/password-reset-request", userController.passowrdResetRequest);
router.post("/password-reset", userController.passowrdReset);

module.exports = router;
