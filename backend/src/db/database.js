const { Pool } = require('pg');

const isProduction = process.env.NODE_ENV === 'production';
const connectionString = process.env.DATABASE_URL;

const pool = new Pool({
  connectionString,
  ssl: isProduction && connectionString && !connectionString.includes('localhost') && !connectionString.includes('@db:')
    ? { rejectUnauthorized: false }
    : false,
});

async function initDatabase() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS books (
      id SERIAL PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      author VARCHAR(150) NOT NULL,
      votes INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const { rows } = await pool.query('SELECT COUNT(*)::int AS total FROM books');
  if (rows[0].total === 0) {
    await pool.query(`
      INSERT INTO books (title, author, votes) VALUES
      ('Dom Casmurro', 'Machado de Assis', 12),
      ('Grande Sertão: Veredas', 'João Guimarães Rosa', 9),
      ('A Hora da Estrela', 'Clarice Lispector', 15),
      ('Capitães da Areia', 'Jorge Amado', 8);
    `);
  }
}

module.exports = { pool, initDatabase };
