const { body } = require("express-validator");

exports.registerValidator = [
  body("username").notEmpty().withMessage("Username required"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 chars"),
];

exports.loginValidator = [
  body("username").notEmpty(),
  body("password").notEmpty(),
];
