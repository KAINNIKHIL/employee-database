const mongoose = require("mongoose");

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  phone: String,
  department: String,
  roleId: { type: mongoose.Schema.Types.ObjectId, ref: "Role" }
}, { timestamps: true });

module.exports = mongoose.model("Employee", employeeSchema);
