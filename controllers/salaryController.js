const Salary = require("../models/Salary");

exports.assignSalary = async (req, res) => {
  try {
    const salary = await Salary.create(req.body);
    res.status(201).json(salary);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getSalaryHistory = async (req, res) => {
  try {
    const salaries = await Salary.find({ employeeId: req.params.employeeId }).sort({ effectiveDate: -1 });
    res.json(salaries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
