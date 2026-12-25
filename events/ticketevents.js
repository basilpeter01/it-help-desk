const EventEmitter=require('events');
const eventEmitter=new EventEmitter();
console.log('ticket events file created');
eventEmitter.on('ticketCreated',(ticket)=>{
    console.log("new ticket is created",ticket.ticketId);
});
module.exports=eventEmitter;
