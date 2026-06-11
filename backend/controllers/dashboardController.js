const db = require('../config/db');

const getDashboardStats = async (req, res) => {
    try {
        const [taskStats] = await db.query(`
            SELECT 
                COUNT(*) as total_tasks,
                SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed_tasks,
                SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending_tasks,
                SUM(CASE WHEN status = 'in-progress' THEN 1 ELSE 0 END) as in_progress_tasks
            FROM tasks
        `);

        const [employeeStats] = await db.query(`
            SELECT COUNT(*) as total_employees FROM employees
        `);

        res.json({
            tasks: taskStats[0],
            employees: employeeStats[0]
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getWorkloadDistribution = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT 
                e.id, 
                e.name, 
                SUM(t.estimated_hours) as total_workload
            FROM employees e
            LEFT JOIN tasks t ON e.id = t.assigned_to AND t.status != 'completed'
            GROUP BY e.id, e.name
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { getDashboardStats, getWorkloadDistribution };
