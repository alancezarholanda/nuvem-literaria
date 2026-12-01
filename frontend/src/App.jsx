import { useEffect, useState } from 'react';

const API_URL = (
  window.__ENV__?.VITE_API_URL ||
  import.meta.env.VITE_API_URL ||
  'http://localhost:3000'
).replace(/\/$/, '');

export default function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  async function loadBooks() {
    try {
      setError('');
      const response = await fetch(`${API_URL}/api/books`);
      if (!response.ok) throw new Error('Falha ao buscar catálogo.');
      const data = await response.json();
      setBooks(data);
    } catch (err) {
      setError(`Não foi possível conectar à API (${API_URL}).`);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBooks();
  }, []);

  async function handleAddBook(e) {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;
    try {
      const response = await fetch(`${API_URL}/api/books`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, author }),
      });
      if (!response.ok) throw new Error('Erro ao cadastrar livro.');
      setTitle('');
      setAuthor('');
      await loadBooks();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleVote(id) {
    try {
      const response = await fetch(`${API_URL}/api/books/${id}/vote`, {
        method: 'POST',
      });
      if (!response.ok) throw new Error('Erro ao registrar voto.');
      await loadBooks();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="container">
      <header className="header">
        <h1>LendoMais</h1>
        <p>Operação Nuvem Literária — Catálogo e Votação de Livros</p>
      </header>

      <form className="form" onSubmit={handleAddBook}>
        <input
          type="text"
          placeholder="Título do livro"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Autor(a)"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required
        />
        <button type="submit">Adicionar Livro</button>
      </form>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <p>Carregando catálogo...</p>
      ) : (
        <ul className="book-list">
          {books.map((book) => (
            <li key={book.id} className="book-card">
              <div>
                <strong>{book.title}</strong>
                <span>{book.author}</span>
              </div>
              <button onClick={() => handleVote(book.id)}>
                Votar ({book.votes})
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
