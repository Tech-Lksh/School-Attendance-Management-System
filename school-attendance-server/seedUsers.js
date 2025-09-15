const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User"); // Path check karo

require("dotenv").config();

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("MongoDB connected"))
.catch((err) => console.log(err));

const seedUsers = async () => {
  const users = [
    {
      name: "Admin",
      email: "admin@example.com",
      password: "123456",
      role: "admin",
    },
    {
      name: "Teacher One",
      email: "teacher1@example.com",
      password: "123456",
      role: "teacher",
    },
    {
      name: "Student One",
      email: "student1@example.com",
      password: "123456",
      role: "student",
    },
  ];

  for (let user of users) {
    const exists = await User.findOne({ email: user.email });
    if (!exists) {
      const hashedPassword = await bcrypt.hash(user.password, 10);
      await User.create({ ...user, password: hashedPassword });
      console.log(`User created: ${user.email}`);
    } else {
      console.log(`User already exists: ${user.email}`);
    }
  }

  mongoose.disconnect();
};

seedUsers();
