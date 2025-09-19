const mongoose = require("mongoose");

const salarySchema = new mongoose.Schema({
  employeeId: { type: mongoose.Schema.Types.ObjectId, ref: "Employee", required: true },
  amount: { type: Number, required: true },
  effectiveDate: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Salary", salarySchema);
