const express = require("express");
const session = require("express-session");
const path = require("node:path");
const passport = require("passport");
const db = require('./db/queries');
require('dotenv').config();
const bcrypt = require("bcryptjs");
const LocalStrategy = require('passport-local').Strategy;
const indexRouter = require('./routes/indexRouter');
const signUpRouter = require('./routes/signUpRouter');
const loginRouter = require('./routes/loginRouter');
const logoutRouter = require('./routes/logoutRouter');
const membershipRouter = require('./routes/membershipRouter');
const newPostRouter = require('./routes/newPostRouter');
const deletePostRouter = require('./routes/deletePostRouter');

const app = express();
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false }));
app.use(passport.session());
app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
})
passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const user = await db.getUserByUsername(username);
      if (!user) {
        return done(null, false, { message: "Incorrect username" });
      }
      const match = await bcrypt.compare(password, user.password_hash);
      if (!match) {
        return done(null, false, { message: "Incorrect password" });
      }
      return done(null, user);
    } catch(err) {
      return done(err);
    }
  })
);
passport.serializeUser((user, done) => {
  done(null, user.id);
});
passport.deserializeUser(async (id, done) => {
  try {
    const user = await db.getUserById(id);
    done(null, user);
  } catch(err) {
    done(err);
  }
});

app.use('/sign-up', signUpRouter);
app.use('/login', loginRouter);
app.use('/logout', logoutRouter);
app.use('/membership', membershipRouter);
app.use('/new-post', newPostRouter);
app.use('/delete-post', deletePostRouter);
app.use('/', indexRouter);

const PORT = 3000;
app.listen(PORT, async () => {
  console.log(`running app.js on ${PORT}`);
})