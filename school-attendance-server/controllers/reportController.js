const Attendance = require("../models/Attendance");
const Class = require("../models/Class");
const excelJS = require("exceljs");

// Class-wise report
exports.getClassReport = async (req, res) => {
  try {
    const classes = await Class.find().populate("students", "name");

    let report = [];

    for (let c of classes) {
      let totalPresent = 0;
      let totalAbsent = 0;

      const attendanceRecords = await Attendance.find({ classId: c._id });

      attendanceRecords.forEach((record) => {
        record.records.forEach((r) => {
          if (r.status === "Present") totalPresent++;
          else totalAbsent++;
        });
      });

      report.push({
        className: c.className,
        present: totalPresent,
        absent: totalAbsent,
      });
    }

    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Export Excel Report
exports.downloadReport = async (req, res) => {
  try {
    const workbook = new excelJS.Workbook();
    const worksheet = workbook.addWorksheet("Attendance Report");

    worksheet.columns = [
      { header: "Class Name", key: "className", width: 25 },
      { header: "Present", key: "present", width: 15 },
      { header: "Absent", key: "absent", width: 15 },
    ];

    const classes = await Class.find();
    for (let c of classes) {
      let present = 0,
        absent = 0;

      const attendanceRecords = await Attendance.find({ classId: c._id });
      attendanceRecords.forEach((record) => {
        record.records.forEach((r) => {
          if (r.status === "Present") present++;
          else absent++;
        });
      });

      worksheet.addRow({ className: c.className, present, absent });
    }

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );
    res.setHeader("Content-Disposition", "attachment; filename=attendance_report.xlsx");

    await workbook.xlsx.write(res);
    res.status(200).end();
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
