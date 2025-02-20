const { getCachedData } = require("../../services/dataCache");
const {
  scopeBasedData,
  getTotalEmissions,
  getCategoryBasedEmissions,
  emissionsOverTime,
  getUniqueEntities,
  getAverageCategoryEmissions,
} = require("../../services/analytics");

const data = getCachedData();

exports.getScopeBasedData = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  const scopedData = scopeBasedData(data);

  res.json(scopedData);
};

exports.getTotalEmissions = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  const totalEmissions = getTotalEmissions(data);

  res.json(totalEmissions);
};

exports.getCategoryBasedData = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  const totalEmissions = getCategoryBasedEmissions(
    data,
    req.query.startDate,
    req.query.endDate
  );

  res.json(totalEmissions);
};

exports.getEmissionsOverTime = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  const type = req?.query.type ?? "year";
  const totalEmissions = emissionsOverTime(data, type.toLowerCase());

  res.json(totalEmissions);
};

exports.getAllEntities = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  const type = req?.query.type ?? "year";
  const totalEmissions = getUniqueEntities(data);

  res.json(totalEmissions);
};

exports.getAvgEmissions = (req, res) => {
  if (!data) {
    return res.status(500).json({ error: "Data not loaded yet." });
  }
  const totalEmissions = getAverageCategoryEmissions(data);

  res.json(totalEmissions);
};
