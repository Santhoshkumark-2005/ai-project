const db = require('../config/db');

const getEmployees = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM employees');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createEmployee = async (req, res) => {
    const { name, role, workload_hours, performance_score } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO employees (name, role, workload_hours, performance_score) VALUES (?, ?, ?, ?)',
            [name, role, workload_hours || 0, performance_score || 0.0]
        );
        res.status(201).json({ id: result.insertId, name, role, workload_hours, performance_score });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateEmployee = async (req, res) => {
    const { id } = req.params;
    const { name, role, workload_hours, performance_score } = req.body;
    try {
        await db.query(
            'UPDATE employees SET name=?, role=?, workload_hours=?, performance_score=? WHERE id=?',
            [name, role, workload_hours, performance_score, id]
        );
        res.json({ message: 'Employee updated successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteEmployee = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM employees WHERE id=?', [id]);
        res.json({ message: 'Employee deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getEmployees, createEmployee, updateEmployee, deleteEmployee };
