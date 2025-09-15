const User = require("../models/User");
const bcrypt = require("bcrypt");
const Class = require("../models/Class");

exports.addTeacher = async (req, res) => {
  try {
    const { name, email, password, subject } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newTeacher = new User({
      name,
      email,
      password: hashedPassword,
      role: "teacher",
      subject,
    });

    await newTeacher.save();
    res.status(201).json({ message: "Teacher added successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTeachers = async (req, res) => {
  try {
    const teachers = await User.find({ role: "teacher" });
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getTeacherClasses = async (req, res) => {
  try {
    const classes = await Class.find({ teacher: req.user.id }).populate(
      "students",
      "name email"
    );
    res.json(classes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};