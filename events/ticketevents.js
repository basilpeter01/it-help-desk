const EventEmitter=require('events');
const eventEmitter=new EventEmitter();
console.log('ticket events file created');
eventEmitter.on('ticketcreated',(ticket)=>{
    console.log("new ticket is created",ticket.id);
});
module.exports=eventEmitter;
