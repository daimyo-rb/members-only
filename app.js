const path = require("node:path");
const express = require("express");

const app = express();
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('index');
});

const PORT = 3000;
app.listen(PORT, async () => {
  console.log(`running app.js on ${PORT}`);
})