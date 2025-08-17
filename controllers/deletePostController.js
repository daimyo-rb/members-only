const db = require('../db/queries');

async function getDeletePost(req, res) {
  await db.deleteMessageById(req.params.postId);
  res.redirect('/');
}

module.exports = {
  getDeletePost
}