
const express = require('express');
const app = express();
const ticketroutes = require('./routes/ticketroute.js');
const { loadTickets } = require('./controller/ticketcontroller.js');
app.use(express.json());
app.use('/api/tickets', ticketroutes);
loadTickets()
    .then(() => {
        app.listen(3000, () => {
            console.log("server is running....");
        });
    })
    .catch(error => {
        console.error("Error loading tickets:", error);
    });
