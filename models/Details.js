const mongoose = require("mongoose");

const detailsSchema = new mongoose.Schema({
  occupation: { type: String, required: true },
  skills: { type: String, required: true },
  experience: { type: String, required: true },
  address: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model("Details", detailsSchema);
