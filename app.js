const path = require("node:path");
const express = require("express");
const indexRouter = require('./routes/indexRouter');
const signUpRouter = require('./routes/signUpRouter');

const app = express();
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.use('/sign-up', signUpRouter);

const PORT = 3000;
app.listen(PORT, async () => {
  console.log(`running app.js on ${PORT}`);
})