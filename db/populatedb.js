#! /usr/bin/env node
require('dotenv').config();
const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS membership_types (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  name VARCHAR (50) NOT NULL
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  first_name VARCHAR ( 50 ) NOT NULL,
  last_name VARCHAR ( 50 ) NOT NULL,
  username VARCHAR ( 50 ) UNIQUE NOT NULL,
  password_hash VARCHAR ( 60 ) NOT NULL,
  membership_code INTEGER NOT NULL,
  is_admin BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (membership_code) REFERENCES membership_types(id)
);

CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  title VARCHAR (100) NOT NULL,
  created_at TIMESTAMP DEFAULT now(),
  message TEXT NOT NULL,
  author_id INTEGER,
  FOREIGN KEY (author_id) REFERENCES users(id)
);

INSERT INTO membership_types (name)
  SELECT * FROM (
    VALUES ('non-member'), ('member')
  ) as v(name)
  WHERE NOT EXISTS (
  SELECT 1 FROM membership_types
);

INSERT INTO users (first_name, last_name, username, password_hash, membership_code, is_admin)
  SELECT * FROM (
  VALUES
    ('Bob', 'Ross', 'bobross@gmail.com',
      '$2b$10$c5zAJDFdhukqNv9bmp8TY.dyU1SuHxdQXNToXh3jkfHAyYYa.Czim', 2, TRUE),
    ('Kevin', 'Stacks', 'sv@gmail.com',
      '$2b$10$lJmF3amXFFaapZxhuZqUOu81vZ2A/WCPOG1tSxOV3YiPTvul47Sci', 1, FALSE),
    ('David', 'Wu', 'dwu@gmail.com',
      '$2b$10$I0GNJ1.RfQ/zxG.RHl1/w.MgEq0Mm5wQcDxCCBB8rTPUynZhX09qa', 2, FALSE)
  ) as v(first_name, last_name, username, password_hash, membership_code, is_admin)
  WHERE NOT EXISTS (
  SELECT 1 FROM users
);

INSERT INTO messages (title, created_at, message, author_id)
  SELECT * FROM (
  VALUES
    ('my first post', now(), 'hey i made a post', 1),
    ('best food?', now(), 'I like pizza the best', 2),
    ('hotdog  is a taco', now(), 'its just science', 3)
  ) as v(title, created_at, message, author_id)
  WHERE NOT EXISTS (
  SELECT 1 FROM messages
);
`;

async function main() {
  console.log("seeding...");
  const client = new Client({
    connectionString: process.env.DATABASE_URL
  });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("done");
}

main();