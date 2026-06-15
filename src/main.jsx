import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Dice5, Heart, Plus, Quote, Search, Sparkles, Trash2 } from 'lucide-react';
import './styles.css';

const apiBase = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

function App() {
  const [jokes, setJokes] = useState([]);
  const [randomJoke, setRandomJoke] = useState(null);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ setup: '', punchline: '', category: 'general' });
  const [status, setStatus] = useState('Loading the jar...');

  const totalLikes = useMemo(
    () => jokes.reduce((sum, joke) => sum + joke.likes, 0),
    [jokes]
  );

  async function loadJokes(nextSearch = search) {
    const params = new URLSearchParams();
    if (nextSearch.trim()) {
      params.set('search', nextSearch.trim());
    }

    const response = await fetch(`${apiBase}/jokes?${params}`);
    const data = await response.json();
    setJokes(data);
    setStatus(data.length ? 'Ready for giggles.' : 'The jar is empty. Add the first joke.');
  }

  useEffect(() => {
    loadJokes().catch(() => setStatus('Could not reach the API. Is the server running?'));
  }, []);

  async function addJoke(event) {
    event.preventDefault();
    setStatus('Adding joke...');

    const response = await fetch(`${apiBase}/jokes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });

    if (!response.ok) {
      const error = await response.json();
      setStatus(error.message || 'Could not add joke.');
      return;
    }

    setForm({ setup: '', punchline: '', category: 'general' });
    await loadJokes();
  }

  async function likeJoke(id) {
    const response = await fetch(`${apiBase}/jokes/${id}/like`, { method: 'PATCH' });
    if (response.ok) {
      await loadJokes();
    }
  }

  async function deleteJoke(id) {
    const response = await fetch(`${apiBase}/jokes/${id}`, { method: 'DELETE' });
    if (response.ok) {
      await loadJokes();
    }
  }

  async function pickRandom() {
    setStatus('Shaking the jar...');
    const response = await fetch(`${apiBase}/jokes/random`);
    if (!response.ok) {
      setStatus('No random joke available yet.');
      return;
    }

    setRandomJoke(await response.json());
    setStatus('A joke escaped the jar.');
  }

  async function runSearch(event) {
    event.preventDefault();
    await loadJokes(search);
  }

  return (
    <main className="app-shell">
      <section className="workspace">
        <div className="hero">
          <p className="eyebrow">Node + React + MongoDB</p>
          <h1>Joke Jar</h1>
          <p className="intro">
            A small full-stack playground for storing tiny jokes, liking favorites,
            searching categories, and pulling one at random.
          </p>
          <div className="stats">
            <span>{jokes.length} jokes</span>
            <span>{totalLikes} likes</span>
            <span>{status}</span>
          </div>
        </div>

        <div className="tool-grid">
          <form className="panel form-panel" onSubmit={addJoke}>
            <h2>Add a joke</h2>
            <label>
              Setup
              <input
                required
                maxLength="160"
                value={form.setup}
                onChange={(event) => setForm({ ...form, setup: event.target.value })}
                placeholder="Why did the..."
              />
            </label>
            <label>
              Punchline
              <textarea
                required
                maxLength="220"
                value={form.punchline}
                onChange={(event) => setForm({ ...form, punchline: event.target.value })}
                placeholder="Because..."
              />
            </label>
            <label>
              Category
              <input
                maxLength="40"
                value={form.category}
                onChange={(event) => setForm({ ...form, category: event.target.value })}
                placeholder="developer"
              />
            </label>
            <button className="primary-button" type="submit">
              <Plus size={18} />
              Add joke
            </button>
          </form>

          <section className="random-panel">
            <div className="random-header">
              <div>
                <span className="random-kicker">
                  <Sparkles size={15} />
                  Surprise mode
                </span>
                <h2>Random pull</h2>
              </div>
              <button className="random-dice-button" onClick={pickRandom} aria-label="Pick random joke">
                <Dice5 size={24} />
              </button>
            </div>
            {randomJoke ? (
              <article className="random-joke">
                <div className="random-meta">
                  <span>{randomJoke.category}</span>
                  <span>{randomJoke.likes} likes</span>
                </div>
                <Quote className="quote-icon" size={28} />
                <strong>{randomJoke.setup}</strong>
                <div className="punchline-box">
                  <p>{randomJoke.punchline}</p>
                </div>
              </article>
            ) : (
              <div className="random-empty">
                <Dice5 size={42} />
                <p>Tap the dice to pull a surprise from MongoDB.</p>
              </div>
            )}
          </section>
        </div>

        <section className="joke-area">
          <form className="search-row" onSubmit={runSearch}>
            <Search size={18} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search setup, punchline, or category"
            />
            <button type="submit">Search</button>
          </form>

          <div className="joke-list">
            {jokes.map((joke) => (
              <article className="joke-card" key={joke.id}>
                <div>
                  <span className="tag">{joke.category}</span>
                  <h3>{joke.setup}</h3>
                  <p>{joke.punchline}</p>
                </div>
                <div className="actions">
                  <button onClick={() => likeJoke(joke.id)} aria-label="Like joke">
                    <Heart size={17} />
                    {joke.likes}
                  </button>
                  <button onClick={() => deleteJoke(joke.id)} aria-label="Delete joke">
                    <Trash2 size={17} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
