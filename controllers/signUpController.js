const db = require('../db/queries');
const bcrypt = require("bcryptjs");
const { body, validationResult } = require("express-validator");

function getSignUp(req, res) {
  res.render('sign-up');
}

const postSignUp = [
  body('first_name').trim()
    .isLength({ min: 1, max: 50 }).withMessage('First name must be between 1 and 50 characters.'),
  body('last_name').trim()
    .isLength({ min: 1, max: 50 }).withMessage('Last name must be between 1 and 50 characters.'),
  body('username').trim()
    .isLength({ min: 1, max: 50 }).withMessage('Username must be between 1 and 50 characters.')
    .custom(async (value, { req }) => {
      const user = await db.getUserByUsername(value);
      if (user) {
        throw new Error('username already in use');
      }
    }),
  body('password').trim()
    .isLength({ min: 8, max: 100 }).withMessage('Password must be between 8 and 100 characters.')
    .custom((value) => {
      if (!/\d/.test(value)) {
        throw new Error('Password must contain at least one number.');
      }
      return true;
    })
    .custom((value, { req }) => {
      if (value !== req.body.repeat_password) {
        throw new Error('Passwords must match');
      }
      return true;
    }),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('sign-up', {errors: errors.array()});
    }
    const { first_name, last_name, username, password, admin_checkbox } = req.body;
    const isAdmin = admin_checkbox == 'yes' ? true : false;
    const password_hash = await bcrypt.hash(password, 10); 
    await db.createNewUser(first_name, last_name, username, password_hash, isAdmin);
    res.redirect('/');
  }
]

module.exports = {
  getSignUp,
  postSignUp
}