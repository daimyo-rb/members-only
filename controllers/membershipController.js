const db = require('../db/queries');
require('dotenv').config();

function getMembership(req, res) {
  if (req.isAuthenticated()) {
    res.render('membership');
  } else {
    res.redirect('/login')
  }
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