const express = require("express");
const router = express.Router();
const { assignSalary, getSalaryHistory } = require("../controllers/salaryController");

router.post("/", assignSalary);
router.get("/:employeeId", getSalaryHistory);

module.exports = router;
