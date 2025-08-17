const db = require('../db/queries');
const { body, validationResult } = require("express-validator");

function getNewPost(req, res) {
  res.render('newPost');
}

const postNewPost = [
  body('title').trim()
    .isLength({ min: 1, max: 100 }).withMessage('Title must be between 1 and 100 characters.'),
  body('message').trim()
    .isLength({ min: 1, max: 50 }).withMessage('Message must be between 1 and 2000 characters.'),
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('newPost', {errors: errors.array()});
    }
    const { title, message } = req.body;
    await db.createNewMessage(title, message, req.user.id);
    res.redirect('/');
  }
]

module.exports = {
  getNewPost,
  postNewPost
}