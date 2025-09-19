const History = require("../models/History");

exports.getHistory = async (req, res) => {
  try {
    const logs = await History.find({ employeeId: req.params.employeeId }).sort({ changedAt: -1 });
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
