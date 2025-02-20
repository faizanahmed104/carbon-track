const mongoose = require("mongoose");

const FileHistoryModel = new mongoose.Schema(
  {
    fileName: {
      type: String,
      required: true,
    },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user" },
    calculationMethod: {
      type: String,
      required: true,
    },
    emissionFactor: {
      type: String,
      required: true,
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const FileHisModel = mongoose.model("fileHistory", FileHistoryModel);

module.exports = FileHisModel;
