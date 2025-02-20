const express = require("express");
const analyticsController = require("../../controllers/analytics");

const router = express.Router();

// Route to read the Excel file for scopes Data
router.get("/scopes", analyticsController.getScopeBasedData);

// Route to read the Excel file For total emissions Data
router.get("/total-emissions", analyticsController.getTotalEmissions);

// Route to for category based emisisons
router.get(
  "/category-based-emissions",
  analyticsController.getCategoryBasedData
);

// // Route to for emissions over time
router.get("/emissions-over-time", analyticsController.getEmissionsOverTime);

// // Route to for getting entitites
router.get("/entities", analyticsController.getAllEntities);

// // Route to for getting avg emisisons
router.get("/get-avg", analyticsController.getAvgEmissions);

module.exports = router;
