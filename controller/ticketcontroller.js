
const fs = require('fs').promises;
const path = require('path');

const filepath = path.join(__dirname, '../data/tickets.json');
const eventEmitter = require('../events/ticketevents.js');

let tickets = [];
let nextid = 1;
let status = 'open';

const employees = [
    { id: "EMP001", name: 'arun' },
    { id: 'EMP002', name: 'arjun' },
    { id: 'EMP003', name: 'lisa' },
    { id: 'EMP004', name: 'levi' }
];

// save tickets
async function savetickets() {
    await fs.writeFile(
        filepath,
        JSON.stringify(tickets, null, 2)
    );
}

// load tickets
async function loadTickets() {
    try {
        const data = await fs.readFile(filepath, 'utf8');
        tickets = JSON.parse(data);

    } catch (error) {
        if (error.code === 'ENOENT') {
            tickets = [];
            await savetickets();
        } else {
            throw error;
        }
    }

    // Generate random id
    tickets.forEach(t => {
        const num = Number(t.ticketId.slice(3));

        if (num >= nextid) {
            nextid = num + 1;
        }
    });
}

// create ticket
const createticket = async (req, res) => {
    try {
        const { empid, title, description, priority, category } = req.body;

        const employee = employees.find(e => e.id === empid);

        if (!employee) {
            return res.status(404).json({
                message: "employee not found"
            });
        }

        const ticket = {
            employeeId: empid,
            ticketId: "TKT" + String(nextid++).padStart(3, "0"),
            title: title,
            description: description,
            priority: priority,
            category: category,
            status: status,
            createdAt:new Date().toISOString()
        };

        tickets.push(ticket);

        await savetickets();

        eventEmitter.emit('ticketCreated', ticket);

        res.status(201).json({
            message: "the ticket is created successfully",
            data: ticket
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// filter ticket
const filterticket = (req, res) => {
    let result = tickets;

    const { priority, status, category } = req.query;

    if (status) {
        result = result.filter(t => t.status === status);
    }

    if (priority) {
        result = result.filter(t => t.priority === priority);
    }

    if (category) {
        result = result.filter(t => t.category.toLowerCase() === category.toLowerCase());
    }

    res.json(result);
};

// retrieve employee ticket
const getempticket = (req, res) => {
    const empid = req.params.empid;

    const result = tickets.filter(t => t.employeeId === empid);

    res.json(result);
};

// retrieve ticket by id
const getticket = (req, res) => {
    const id = req.params.id;

    const ticket = tickets.find(t => t.ticketId == id);

    if (!ticket) {
        return res.status(404).json({
            message: "ticket not found"
        });
    }

    res.json(ticket);
};

// delete ticket
const deleteticket = async (req, res) => {
    try {
        const id = req.params.id;

        const index = tickets.findIndex(t => t.ticketId == id);

        if (index === -1) {
            return res.status(404).json({
                message: "ticket not found"
            });
        }

        const deleted = tickets.splice(index, 1);

        await savetickets();

        res.status(200).json({
            message: "deleted the ticket successfully",
            data: deleted[0]
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// update status
const updatestatus = async (req, res) => {
    try {
        const id = req.params.id;

        const index = tickets.findIndex(t => t.ticketId == id);

        if (index === -1) {
            return res.status(404).json({
                message: "ticket not found"
            });
        }

        const allowedstatus = [
            "open",
            "assigned",
            "in progress",
            "resolved",
            "closed"
        ];

        const newstatus = req.body.status;

        if (!allowedstatus.includes(newstatus)) {
            return res.status(400).json({
                message: "invalid status"
            });
        }

        const ticket = tickets[index];

        ticket.status = newstatus;

        await savetickets();

        res.json({
            message: "updated successfully",
            data: ticket
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// update priority
const updatepriority = async (req, res) => {
    try {
        const id = req.params.id;

        const index = tickets.findIndex(t => t.ticketId == id);

        if (index === -1) {
            return res.status(404).json({
                message: "ticket not found"
            });
        }

        const allowedpriority = [
            "low",
            "medium",
            "high",
            "critical"
        ];

        const newpriority = req.body.priority;

        if (!allowedpriority.includes(newpriority)) {
            return res.status(400).json({
                message: "invalid priority"
            });
        }

        const ticket = tickets[index];

        ticket.priority = newpriority;

        await savetickets();

        res.json({
            message: "updated successfully",
            data: ticket
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    loadTickets,
    createticket,
    filterticket,
    getticket,
    getempticket,
    deleteticket,
    updatestatus,
    updatepriority
};
