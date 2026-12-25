
const express = require('express');
const router = express.Router();

const {
    createticket,
    filterticket,
    getticket,
    getempticket,
    deleteticket,
    updatepriority,
    updatestatus
} = require('../controller/ticketcontroller.js');

const { ticketvalidation } = require('../middleware/ticketvalidation.js');

router.post('/', ticketvalidation, createticket);
router.get('/', filterticket);
router.get('/employee/:empid', getempticket);
router.get('/:id', getticket);
router.delete('/:id', deleteticket);
router.patch('/:id/status', updatestatus);
router.patch('/:id/priority', updatepriority);
module.exports = router;
