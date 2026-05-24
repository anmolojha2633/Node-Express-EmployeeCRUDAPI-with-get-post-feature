const express = require("express");

const router = express.Router();

const {
    getEmployees,
    createEmployee,
} = require("../controllers/EmployeeController");

router.get("/", getEmployees);

router.post("/", createEmployee);

module.exports = router;