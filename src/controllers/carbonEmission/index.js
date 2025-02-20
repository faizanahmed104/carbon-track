const { getCachedData } = require("../../services/dataCache");
const {
  getTotalEmissions,
  getAnnualEmissions,
  getCurrentMonthData,
  getQuarterlyData,
  getMonthlyData,
  getYearlyData,
  getTopCategoriesWithPercentagesMonthly,
} = require("../../services/carbonEmission");

const data = getCachedData();

// Method read the Excel file for Evolution Data
exports.getEvolutionData = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  const { startDate, endDate, type = "year" } = req.query;

  const groupedData = getDataByType(
    type.toLowerCase(),
    data,
    startDate,
    endDate
  );

  res.json(groupedData);
};

const getDataByType = (type, data, startDate, endDate) => {
  switch (type) {
    case "quarter":
      return getQuarterlyData(data, startDate, endDate);
    case "month":
      return getMonthlyData(data, startDate, endDate);
    case "year":
    default:
      return getYearlyData(data, startDate, endDate);
  }
};

// Method read the Excel file For Breakdown Data
exports.getBreakdown = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  const { startDate, endDate, type = "year" } = req.query;

  const groupedData = getTopCategoriesWithPercentagesMonthly(
    data,
    startDate,
    endDate
  );
  res.json(groupedData);
};

// Method for current year data
exports.getCurrentYear = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  const annualEmissions = getAnnualEmissions(data);
  res.json(annualEmissions);
};

// Method for current month emisisons
exports.getCurrentMonth = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  let currentMonth = getCurrentMonthData(data);
  res.json(currentMonth);
};

// Method to calculating Total Emissions
exports.getTotalEmissions = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  const totalEmissions = getTotalEmissions(data);
  res.json(totalEmissions);
};
