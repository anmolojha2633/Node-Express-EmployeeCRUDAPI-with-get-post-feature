const express = require("express");

const employeeRoutes = require("./routes/EmployeeRoutes");

const app = express();

app.use(express.json());

app.use("/employees", employeeRoutes);

module.exports = app;