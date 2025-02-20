const express = require("express");
const carbonEmissionsController = require("../../controllers/carbonEmission");

const router = express.Router();

// Route to read the Excel file for Evolution Data
router.get("/evolution-data", carbonEmissionsController.getEvolutionData);

// Route to read the Excel file For Breakdown Data
router.get("/breakdown", carbonEmissionsController.getBreakdown);

// Route to for current month emisisons
router.get("/current-year", carbonEmissionsController.getCurrentYear);

// Route to for current month emisisons
router.get("/current-month", carbonEmissionsController.getCurrentMonth);

// Route to for calculating Total Emissions
router.get("/total-emissions", carbonEmissionsController.getTotalEmissions);

module.exports = router;
