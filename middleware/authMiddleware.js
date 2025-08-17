function isAuth(req, res, next) {
  if (req.isAuthenticated()) {
    next();
  } else {
    res.redirect('/login');
  }
}

function isAdmin(req, res, next) {
  if (req.isAuthenticated() && req.user.is_admin) {
    next();
  } else {
    res.status(401).json({ msg: 'You are not authorized to view this resource.'});
  }
}

module.exports = {
  isAuth,
  isAdmin
}