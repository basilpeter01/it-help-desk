const express = require('express');
const router = express.Router();
const { createEmployee, getEmployeeById } = require('../controller/employeeController.js');
const { validateEmployee } = require('../middleware/employeeValidation.js');

router.post('/', validateEmployee, createEmployee);
router.get('/:id', getEmployeeById);

module.exports = router;

