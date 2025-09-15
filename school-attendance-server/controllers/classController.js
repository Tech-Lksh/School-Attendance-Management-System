const Class = require("../models/Class");
const User = require("../models/User");

exports.createClass = async (req, res) => {
  try {
    const { className, teacherId, studentIds } = req.body;

    const existing = await Class.findOne({ className });
    if (existing) return res.status(400).json({ message: "Class already exists" });

    const newClass = new Class({
      className,
      teacher: teacherId,
      students: studentIds,
    });

    await newClass.save();
    res.status(201).json({ message: "Class created successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getClasses = async (req, res) => {
  try {
    const classes = await Class.find()
      .populate("teacher", "name email")
      .populate("students", "name email");
    res.json(classes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
