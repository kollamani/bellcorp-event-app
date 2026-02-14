const Event = require('../models/Event');

const getEvents = async (req, res) => {
    const { search, category, location } = req.query;
    let query = {};

    // Use Regex for case-insensitive text search
    if (search) query.name = { $regex: search, $options: 'i' };
    
    // Filter by exact category or location if provided
    if (category) query.category = category;
    if (location) query.location = location;

    try {
        const events = await Event.find(query);
        res.status(200).json(events);
    } catch (error) {
        res.status(500).json({ message: "Error fetching events" });
    }
};

module.exports = { getEvents };