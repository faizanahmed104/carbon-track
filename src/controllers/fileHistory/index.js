const FileHistoryModel = require("../../models/fileHistory");

exports.getFileHistory = async (req, res) => {
  const emissionFactor = req.query.emissionFactor;
  const calculationMethod = req.query.calculationMethod;

  if (!emissionFactor || !calculationMethod) {
    return res.status(400).send("Missing paramters");
  }

  try {
    const fileHistory = await FileHistoryModel.find({
      calculationMethod: new RegExp(calculationMethod, "i"),
      emissionFactor: new RegExp(emissionFactor, "i"),
    });

    const response = {
      data: fileHistory,
      emissionFactor: emissionFactor,
    };

    return res.status(200).json(response);
  } catch (err) {
    console.error(err);
    return res
      .status(500)
      .json({ error: "Error occurred while getting file history" });
  }
};
