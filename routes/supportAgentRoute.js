const express = require('express');
const router = express.Router();
const { createSupportAgent, getSupportAgents } = require('../controller/supportAgentController.js');
const { validateSupportAgent } = require('../middleware/employeeValidation.js');

router.post('/', validateSupportAgent, createSupportAgent);
router.get('/', getSupportAgents);

module.exports = router;

