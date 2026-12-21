import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const games = [
  {
    id: 1,
    name: 'Memory Match',
    emoji: '🧠',
    category: 'Puzzle',
    age: '4–7',
    price: 'Free',
    description: 'Match colourful cards and improve your memory.'
  },
  {
    id: 2,
    name: 'Space Adventure',
    emoji: '🚀',
    category: 'Adventure',
    age: '6–12',
    price: 'Premium',
    description: 'Explore exciting planets and discover new worlds.'
  },
  {
    id: 3,
    name: 'Math Challenge',
    emoji: '🔢',
    category: 'Education',
    age: '6–9',
    price: 'Free',
    description: 'Have fun solving exciting maths challenges.'
  },
  {
    id: 4,
    name: 'Animal World',
    emoji: '🦁',
    category: 'Education',
    age: '2–5',
    price: 'Free',
    description: 'Discover amazing animals and their sounds.'
  },
  {
    id: 5,
    name: 'Super Racing',
    emoji: '🏎️',
    category: 'Racing',
    age: '8–12',
    price: 'Premium',
    description: 'Race through exciting tracks and challenges.'
  },
  {
    id: 6,
    name: 'Word Explorer',
    emoji: '📚',
    category: 'Puzzle',
    age: '8–12',
    price: 'Free',
    description: 'Discover words and improve your vocabulary.'
  },
  {
    id: 7,
    name: 'Colour Master',
    emoji: '🎨',
    category: 'Creative',
    age: '4–9',
    price: 'Free',
    description: 'Explore colours and complete fun challenges.'
  },
  {
    id: 8,
    name: 'Galaxy Builder',
    emoji: '🪐',
    category: 'Adventure',
    age: '10–15',
    price: 'Premium',
    description: 'Build your own exciting galaxy.'
  }
];

function Games() {
  const [search, setSearch] = useState('');
  const [priceFilter, setPriceFilter] = useState('All');
  const [category, setCategory] = useState('All');

  const filteredGames = games.filter((game) => {
    const matchesSearch = game.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesPrice =
      priceFilter === 'All' || game.price === priceFilter;

    const matchesCategory =
      category === 'All' || game.category === category;

    return matchesSearch && matchesPrice && matchesCategory;
  });

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">🌌 PROGALAXY</Link>

        <div className="nav-links">
          <Link to="/kids">Kids Zone</Link>
          <Link to="/videos">Videos</Link>
          <Link to="/creative">Creative</Link>
          <Link to="/parents">Parents</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Game Place 🎮</h1>

          <p>
            Play, learn, explore and have fun!
            Discover exciting free and premium games.
          </p>

          <a href="#game-library" className="btn btn-yellow">
            Explore Games
          </a>
        </div>

        <div className="hero-visual">🎮</div>
      </section>

      <section className="section" id="game-library">

        <h2 className="section-title">
          Discover Your Games 🌟
        </h2>

        <p className="section-description">
          All your favourite games in one place!
        </p>

        <input
          type="text"
          placeholder="🔍 Search for a game..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '15px',
            borderRadius: '15px',
            border: '1px solid #ddd',
            marginBottom: '20px',
            outline: 'none'
          }}
        />

        <div style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '25px'
        }}>
          {['All', 'Free', 'Premium'].map((price) => (
            <button
              key={price}
              className="btn btn-primary"
              onClick={() => setPriceFilter(price)}
              style={{
                background:
                  priceFilter === price ? '#7928CA' : '#ddd',
                color:
                  priceFilter === price ? 'white' : '#10152F'
              }}
            >
              {price}
            </button>
          ))}
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{
            padding: '13px',
            borderRadius: '12px',
            border: '1px solid #ddd',
            marginBottom: '30px'
          }}
        >
          <option value="All">All Categories</option>
          <option value="Puzzle">Puzzle</option>
          <option value="Adventure">Adventure</option>
          <option value="Education">Education</option>
          <option value="Racing">Racing</option>
          <option value="Creative">Creative</option>
        </select>

        <div className="card-grid">

          {filteredGames.map((game) => (
            <div className="card" key={game.id}>

              <div className="card-icon">
                {game.emoji}
              </div>

              <h3>{game.name}</h3>

              <p>{game.description}</p>

              <p style={{ marginTop: '10px' }}>
                <strong>Age:</strong> {game.age} years
              </p>

              <p>
                <strong>Category:</strong> {game.category}
              </p>

              <span className={`badge ${
                game.price === 'Free'
                  ? 'badge-free'
                  : 'badge-premium'
              }`}>
                {game.price === 'Free' ? 'FREE' : 'PREMIUM'}
              </span>

              <div style={{ marginTop: '20px' }}>

                {game.price === 'Free' ? (
                  <button
                    className="btn btn-primary"
                    onClick={() => alert(
                      'Game player will be connected here.'
                    )}
                  >
                    Play Now 🎮
                  </button>
                ) : (
                  <button
                    className="btn btn-yellow"
                    onClick={() => alert(
                      'Parent approval and payment will be connected here.'
                    )}
                  >
                    Ask Parent to Unlock 🔒
                  </button>
                )}

              </div>

            </div>
          ))}

        </div>

        {filteredGames.length === 0 && (
          <p style={{ textAlign: 'center', marginTop: '30px' }}>
            No games found. Try another search.
          </p>
        )}

      </section>

      <footer className="footer">
        <h2>🌌 PROGALAXY</h2>
        <p>A Universe of Fun, Learning & Creativity.</p>
      </footer>
    </>
  );
}

export default Games;