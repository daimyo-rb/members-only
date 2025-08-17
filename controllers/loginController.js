const passport = require("passport");
const { body, validationResult } = require("express-validator");

function getLogin(req, res) {
  res.render('login');
}

const postLogin = [
  body('username').trim()
    .isLength({ min: 1, max: 50 }).withMessage('Username must be between 1 and 50 characters.'),
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login"
  })
]

module.exports = {
  getLogin,
  postLogin
}