const {
  createUser,
  findUserByUsername,
  getAllUsers,
} = require("../services/userService");

const {
  hashPassword,
  comparePassword,
} = require("../utils/hash");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { username, password } = req.body;

    const existing = await findUserByUsername(username);
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashed = await hashPassword(password);

    const user = await createUser(username, hashed);

    res.status(201).json({
      success: true,
      data: user,
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// LOGIN
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await findUserByUsername(username);

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    const isMatch = await comparePassword(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    res.json({
      success: true,
      message: "Welcome back!",
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};


// GET USERS
exports.getUsers = async (req, res) => {
  try {
    const users = await getAllUsers();

    res.json(users);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
