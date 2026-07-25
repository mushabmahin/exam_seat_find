const mongoose = require("mongoose");

const seatSchema = new mongoose.Schema({
  roll: { type: String, required: true },
  branch: { type: String, required: true },
  year: { type: Number, required: true },
  room: { type: String, required: true },
  location: { type: String,required: true }
});

// Ensure each student (unique roll and branch combination) has at most one seat allocation
seatSchema.index({ roll: 1, branch: 1 }, { unique: true });


module.exports = mongoose.model("Seat", seatSchema);
