const db = require('../db/queries');

async function getIndex(req, res) {
  const messages = await db.getMessagesWithAuthorNames();
  messages.forEach(msg => {
    const date = new Date(msg.created_at);
    msg.pretty_timestamp = `${String(date.getMonth()+1)}/${
      String(date.getDate())}/${
      String(date.getYear())}`;
  });
  res.render('index', { messages: messages });
}

module.exports = {
  getIndex
}