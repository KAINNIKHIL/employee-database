const Employee = require("../models/Employee");
const History = require("../models/History");

exports.createEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json(employee);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().populate("roleId");
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getEmployee = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id).populate("roleId");
    if (!employee) return res.status(404).json({ message: "Employee not found" });
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateEmployee = async (req, res) => {
  try {
    const oldData = await Employee.findById(req.params.id);
    const updated = await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
    
    // history data
    if (oldData && updated) {
      Object.keys(req.body).forEach(key => {
        if (oldData[key] !== req.body[key]) {
          History.create({
            employeeId: updated._id,
            fieldChanged: key,
            oldValue: oldData[key],
            newValue: req.body[key]
          });
        }
      });
    }
    
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const deleted = await Employee.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Employee not found" });
    res.json({ message: "Employee deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
