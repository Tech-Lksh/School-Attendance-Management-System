const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  classId: { type: mongoose.Schema.Types.ObjectId, ref: "Class" },
  date: { type: Date, default: Date.now },
  records: [
    {
      studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      status: { type: String, enum: ["Present", "Absent"], default: "Absent" },
    },
  ],
});

module.exports = mongoose.model("Attendance", attendanceSchema);
