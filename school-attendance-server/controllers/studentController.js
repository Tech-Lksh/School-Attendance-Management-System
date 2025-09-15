const User = require("../models/User");
const bcrypt = require("bcrypt");

exports.addStudent = async (req, res) => {
  try {
    const { name, email, password, className } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);

    const newStudent = new User({
      name,
      email,
      password: hashedPassword,
      role: "student",
      className,
    });

    await newStudent.save();
    res.status(201).json({ message: "Student added successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getStudents = async (req, res) => {
  try {
    const students = await User.find({ role: "student" });
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
