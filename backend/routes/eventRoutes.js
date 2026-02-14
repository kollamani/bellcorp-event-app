const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

router.get('/', async (req, res) => {
    try {
        const { search, category } = req.query;
        let query = {};

        // 1. Handle Search (Case-insensitive)
        if (search && search.trim() !== "") {
            query.name = { $regex: search, $options: 'i' };
        }

        // 2. Handle Category (Strict check)
        // Only add to query if category is NOT "All" or empty
        if (category && category !== "" && category !== "All") {
            query.category = category; 
        }

        console.log("Final MongoDB Query:", query); // Check your terminal to see this!

        const events = await Event.find(query);
        res.json(events);
    } catch (err) {
        console.error("Backend Filter Error:", err);
        res.status(500).json({ message: "Server Error" });
    }
});

module.exports = router;