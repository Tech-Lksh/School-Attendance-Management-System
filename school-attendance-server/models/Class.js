const mongoose = require("mongoose");

const classSchema = new mongoose.Schema({
  className: { type: String, required: true, unique: true },
  teacher: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // assigned teacher
  students: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // assigned students
});

module.exports = mongoose.model("Class", classSchema);
