const mongoose = require("mongoose");

const historySchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  fieldChanged: String,
  oldValue: String,
  newValue: String,
  changedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("History", historySchema);
