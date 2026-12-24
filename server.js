const express=require('express');
const app=express();
const ticketroutes=require('./routes/ticketroute.js');
app.use(express.json());
app.use('/ticket',ticketroutes);
app.listen(3000,()=>{
    console.log("server is running....");
});
