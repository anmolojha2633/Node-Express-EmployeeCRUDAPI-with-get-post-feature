const pool = require("../db/db");

const getEmployees = async(req, res) => {
    try {
        const result = await pool.query("SELECT * FROM employees");

        res.status(200).json(result.rows);
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

const createEmployee = async(req, res) => {
    try {
        const { name, email, salary } = req.body;

        const query = `
      INSERT INTO employees(name, email, salary)
      VALUES($1, $2, $3)
      RETURNING *
    `;

        const values = [name, email, salary];

        const result = await pool.query(query, values);

        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal Server Error",
        });
    }
};

module.exports = {
    getEmployees,
    createEmployee,
};