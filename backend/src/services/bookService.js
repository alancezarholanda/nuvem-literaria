const { pool } = require('../db/database');

class BookService {
  async listBooks() {
    const { rows } = await pool.query(
      'SELECT id, title, author, votes FROM books ORDER BY votes DESC, id ASC'
    );
    return rows;
  }

  async createBook({ title, author }) {
    if (!title || !author) {
      const err = new Error('Título e autor são obrigatórios.');
      err.status = 400;
      throw err;
    }
    const { rows } = await pool.query(
      'INSERT INTO books (title, author) VALUES ($1, $2) RETURNING id, title, author, votes',
      [title.trim(), author.trim()]
    );
    return rows[0];
  }

  async voteBook(id) {
    const { rows } = await pool.query(
      'UPDATE books SET votes = votes + 1 WHERE id = $1 RETURNING id, title, author, votes',
      [id]
    );
    if (rows.length === 0) {
      const err = new Error('Livro não encontrado.');
      err.status = 404;
      throw err;
    }
    return rows[0];
  }
}

module.exports = new BookService();
