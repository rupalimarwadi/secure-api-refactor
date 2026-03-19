const express = require("express");
const router = express.Router();

const {
  register,
  login,
  getUsers,
} = require("../controllers/authController");

const {
  registerValidator,
  loginValidator,
} = require("../validators/authValidator");

const validate = require("../middleware/validate");

router.post("/createUser", registerValidator, validate, register);
router.post("/login", loginValidator, validate, login);
router.get("/users", getUsers);

module.exports = router;
