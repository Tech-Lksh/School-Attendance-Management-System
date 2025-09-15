const Attendance = require("../models/Attendance");
const Attendance = require("../models/Attendance");
const Class = require("../models/Class");


exports.markAttendance = async (req, res) => {
  try {
    const { classId, records } = req.body;

    const newAttendance = new Attendance({
      classId,
      records,
    });

    await newAttendance.save();
    res.status(201).json({ message: "Attendance marked successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


exports.getStudentAttendance = async (req, res) => {
  try {
    const studentId = req.user.id;

    // Fetch all attendance records where student exists
    const attendanceRecords = await Attendance.find({
      "records.studentId": studentId,
    })
      .populate("classId", "className")
      .sort({ date: -1 });

    // Format response
    let records = [];
    let total = 0;
    let present = 0;

    attendanceRecords.forEach((record) => {
      record.records.forEach((r) => {
        if (String(r.studentId) === String(studentId)) {
          records.push({
            date: record.date,
            className: record.classId.className,
            status: r.status,
          });
          total++;
          if (r.status === "Present") present++;
        }
      });
    });

    const percentage = total > 0 ? ((present / total) * 100).toFixed(2) : 0;

    res.json({ records, percentage });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};