const pool = require('./pool');

async function getMessages() {
  const { rows } = await pool.query('SELECT * FROM messages');
  return rows;
};

async function getMessagesWithAuthorNames() {
  const { rows } = await pool.query(`
    SELECT m.id as id, title, created_at, message, username FROM messages m
    LEFT JOIN users u ON m.author_id = u.id`
  );
  return rows;
}

async function createNewMessage(title, message, author_id) {
  await pool.query(`
    INSERT INTO messages (title, created_at, message, author_id)
    VALUES ($1, now(), $2, $3)`, [title, message, author_id]
  );
}

async function deleteMessageById(id) {
  await pool.query(`
    DELETE FROM messages WHERE id = $1`, [id]
  );
}

async function createNewUser(firstName, lastName, username, passwordHash, isAdmin) {
  await pool.query(`
    INSERT INTO users (first_name, last_name, username, password_hash, membership_code, is_admin)
    VALUES ($1, $2, $3, $4, 1, $5)`, [firstName, lastName, username, passwordHash, isAdmin]
  );
}

async function getUserByUsername(username) {
  const {rows} = await pool.query(`
    SELECT * from users where username = $1;`,
    [username]
  );
  if (rows.length > 1) {
    throw new Error(`${rows.length} users found (expected 1)`);
  }
  return rows[0];
}
async function getUserById(id) {
  const {rows} = await pool.query(`
    SELECT * from users where id = $1;`, [id]
  );
  return rows[0];
}

async function setUserAsMemberById(id) {
  const { rows } = await pool.query(`SELECT id FROM membership_types WHERE name = 'member';`);
  const memberType = rows[0].id;
  await pool.query(`UPDATE users SET membership_code = $1 WHERE id = $2`, [memberType, id]
  );
}

module.exports = {
  getMessages,
  getMessagesWithAuthorNames,
  createNewMessage,
  deleteMessageById,
  createNewUser,
  getUserByUsername,
  getUserById,
  setUserAsMemberById
}