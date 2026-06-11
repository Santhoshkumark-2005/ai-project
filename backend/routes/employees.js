const express = require('express');
const router = express.Router();
const { getEmployees, createEmployee, updateEmployee, deleteEmployee } = require('../controllers/employeeController');
const { verifyToken, isAdmin } = require('../middleware/auth');

router.get('/', verifyToken, getEmployees);
router.post('/', verifyToken, isAdmin, createEmployee);
router.put('/:id', verifyToken, isAdmin, updateEmployee);
router.delete('/:id', verifyToken, isAdmin, deleteEmployee);

module.exports = router;
