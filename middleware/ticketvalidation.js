const ticketvalidation = (req, res, next) => {
    const { empid, title, description, priority, category } = req.body;

    if (!empid || !title || !description || !priority || !category) {
        return res.status(400).json({
            message: "all the ticket fields are required"
        });
    }

    if (typeof priority !== "string") {
        return res.status(400).json({
            message: "priority must be a string"
        });
    }

    const validprio = ["low", "medium", "high", "critical"];

    req.body.priority = priority.toLowerCase();

    if (!validprio.includes(req.body.priority)) {
        return res.status(400).json({
            message: "invalid priority"
        });
    }
    const validcate=["hardware","software","network","account access"];
     if (typeof category !== "string"||!validcate.includes(category.toLowerCase())) {
        return res.status(400).json({
            message: "invalid category"
        });
    }
    req.body.category=category.toLowerCase();
    next();
};

module.exports = { ticketvalidation };
