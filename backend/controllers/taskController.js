const db = require('../config/db');

const getTasks = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT tasks.*, employees.name as assigned_to_name 
            FROM tasks 
            LEFT JOIN employees ON tasks.assigned_to = employees.id
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const createTask = async (req, res) => {
    const { title, description, assigned_to, deadline, status, estimated_hours } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO tasks (title, description, assigned_to, deadline, status, estimated_hours) VALUES (?, ?, ?, ?, ?, ?)',
            [title, description, assigned_to, deadline, status || 'pending', estimated_hours || 0]
        );
        res.status(201).json({ id: result.insertId, title, status });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateTask = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // Employees can update status
    try {
        await db.query('UPDATE tasks SET status=? WHERE id=?', [status, id]);
        res.json({ message: 'Task status updated' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const deleteTask = async (req, res) => {
    const { id } = req.params;
    try {
        await db.query('DELETE FROM tasks WHERE id=?', [id]);
        res.json({ message: 'Task deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getTasks, createTask, updateTask, deleteTask };
