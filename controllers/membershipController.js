const db = require('../db/queries');
require('dotenv').config();

function getMembership(req, res) {
  res.render('membership');
}

async function postMembership(req, res) {
  if (req.body.member_password == process.env.MEMBER_PASSWORD) {
    await db.setUserAsMemberById(req.user.id);
    res.render('newMemberSuccess');
  } else {
    res.render('membership', {errors: [{msg: 'incorrect password'}]});
  }
}

module.exports = {
  getMembership,
  postMembership
}