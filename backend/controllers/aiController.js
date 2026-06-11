const db = require('../config/db');

const predictDelay = async (req, res) => {
    const { employeeId, availableHours } = req.body;
    try {
        const [[workload]] = await db.query(`
            SELECT SUM(estimated_hours) as current_workload 
            FROM tasks 
            WHERE assigned_to = ? AND status != 'completed'
        `, [employeeId]);

        const currentWorkload = workload.current_workload || 0;
        const delayRisk = (currentWorkload / availableHours) * 100;

        let riskLevel = 'Low';
        if (delayRisk > 80) riskLevel = 'High';
        else if (delayRisk > 50) riskLevel = 'Medium';

        res.json({
            employeeId,
            currentWorkload,
            availableHours,
            delayRisk: delayRisk.toFixed(2),
            riskLevel
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const simulateImpact = async (req, res) => {
    const { employeeId, isAbsent } = req.body;
    try {
        // Find affected tasks
        const [affectedTasks] = await db.query(`
            SELECT id, title, estimated_hours 
            FROM tasks 
            WHERE assigned_to = ? AND status != 'completed'
        `, [employeeId]);

        if (isAbsent) {
            // Suggest reassignment for each task
            const reassignments = [];
            for (const task of affectedTasks) {
                const [suggested] = await db.query(`
                    SELECT e.id, e.name, SUM(t.estimated_hours) as current_workload
                    FROM employees e
                    LEFT JOIN tasks t ON e.id = t.assigned_to AND t.status != 'completed'
                    WHERE e.id != ?
                    GROUP BY e.id, e.name
                    ORDER BY current_workload ASC
                    LIMIT 1
                `, [employeeId]);

                reassignments.push({
                    taskId: task.id,
                    taskTitle: task.title,
                    suggestedEmployee: suggested[0] || null
                });
            }

            res.json({
                impact: 'High - Tasks are unassigned',
                affectedTasks,
                suggestedReassignments: reassignments
            });
        } else {
            res.json({ message: 'No simulation parameters provided' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { predictDelay, simulateImpact };
