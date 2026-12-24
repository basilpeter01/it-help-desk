const express=require('express');
const router=express.Router();
const {
    createticket,
    filterticket,
    getticket,
    getempticket,
    deleteticket,
    updatepriority,
    updatestatus
}=require('../controller/ticketcontroller.js');
const {ticketvalidation}=require('../middleware/ticketvalidation.js');
router.post('/',ticketvalidation,createticket);
router.get('/',filterticket);
router.get('/:id',getticket);
router.get('/employee/:empid',getempticket);
router.delete('/:id',deleteticket);
router.patch('/status/:id',updatestatus);
router.patch('/priority/:id',updatepriority);
module.exports=router;

