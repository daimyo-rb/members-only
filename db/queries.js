const pool = require('./pool');

// users, messages, membership_types
async function getMessages() {
  const { rows } = await pool.query('SELECT * FROM messages');
  return rows;
};

async function getMessagesWithAuthorNames() {
  const { rows } = await pool.query(`SELECT title, created_at, message, username FROM messages m
    LEFT JOIN users u ON m.author_id = u.id`);
  return rows;
}

async function createNewUser(firstName, lastName, username, passwordHash) {
  await pool.query(`INSERT INTO users
    (first_name, last_name, username, password_hash, membership_code)
    VALUES ($1, $2, $3, $4, 1)`,
    [firstName, lastName, username, passwordHash]);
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
  createNewUser,
  getUserByUsername,
  getUserById,
  setUserAsMemberById
}