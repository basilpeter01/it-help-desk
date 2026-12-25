const express = require('express');
const app = express();
const ticketroutes = require('./routes/ticketroute.js');
const employeeRoutes = require('./routes/employeeRoute.js');
const supportAgentRoutes = require('./routes/supportAgentRoute.js');
const { loadTickets } = require('./controller/ticketcontroller.js');
const { loadEmployees } = require('./controller/employeeController.js');
const { loadSupportAgents } = require('./controller/supportAgentController.js');

app.use(express.json());
app.use('/api/tickets', ticketroutes);
app.use('/api/employees', employeeRoutes);
app.use('/api/support-agents', supportAgentRoutes);

Promise.all([loadTickets(), loadEmployees(), loadSupportAgents()])
    .then(() => {
        app.listen(3000, () => {
            console.log("server is running....");
        });
    })
    .catch(error => {
        console.error("Error loading data:", error);
    });
