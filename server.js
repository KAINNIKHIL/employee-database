const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
const app = express();
app.use(express.json());

connectDB();

// Routes
app.use("/employees", require("./routes/employeeRoutes"));
app.use("/roles", require("./routes/roleRoutes"));
app.use("/salaries", require("./routes/salaryRoutes"));
app.use("/history", require("./routes/historyRoutes"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
