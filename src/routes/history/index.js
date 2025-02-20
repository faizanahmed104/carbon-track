const express = require("express");
const fileHistoryController = require("../../controllers/fileHistory");
const router = express.Router();

// Route to read the Excel file for scopes Data
router.get("/", fileHistoryController.getFileHistory);
module.exports = router;
