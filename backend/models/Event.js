const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  organizer: String,
  location: { type: String, required: true },
  date: { type: Date, required: true },
  description: String,
  category: { type: String, required: true },
  capacity: { type: Number, required: true },
  attendees: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }] 
}, { timestamps: true });

module.exports = mongoose.model('Event', EventSchema);