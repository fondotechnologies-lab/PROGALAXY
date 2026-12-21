import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const videos = [
  {
    id: 1,
    title: 'Milo’s Funny Adventure',
    emoji: '😂',
    category: 'Cartoons',
    age: '6–12',
    price: 'Free',
    duration: '5 min'
  },
  {
    id: 2,
    title: 'Learn Your ABCs',
    emoji: '🔤',
    category: 'Education',
    age: '2–5',
    price: 'Free',
    duration: '8 min'
  },
  {
    id: 3,
    title: 'The Magical Forest',
    emoji: '🌳',
    category: 'Stories',
    age: '4–9',
    price: 'Premium',
    duration: '12 min'
  },
  {
    id: 4,
    title: 'Explore Space',
    emoji: '🚀',
    category: 'Learning',
    age: '8–12',
    price: 'Free',
    duration: '10 min'
  },
  {
    id: 5,
    title: 'Bedtime Adventures',
    emoji: '🌙',
    category: 'Stories',
    age: '2–7',
    price: 'Premium',
    duration: '15 min'
  },
  {
    id: 6,
    title: 'The Colourful World',
    emoji: '🌈',
    category: 'Education',
    age: '4–7',
    price: 'Free',
    duration: '6 min'
  }
];

function Videos() {
  const [search, setSearch] = useState('');
  const [price, setPrice] = useState('All');
  const [category, setCategory] = useState('All');

  const filteredVideos = videos.filter((video) => {
    const matchesSearch = video.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesPrice =
      price === 'All' || video.price === price;

    const matchesCategory =
      category === 'All' || video.category === category;

    return matchesSearch && matchesPrice && matchesCategory;
  });

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">🌌 PROGALAXY</Link>

        <div className="nav-links">
          <Link to="/kids">Kids Zone</Link>
          <Link to="/games">Games</Link>
          <Link to="/creative">Creative</Link>
          <Link to="/parents">Parents</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Video Place 🎬</h1>

          <p>
            Discover funny cartoons, exciting stories
            and amazing educational videos!
          </p>

          <a href="#video-library" className="btn btn-yellow">
            Explore Videos
          </a>
        </div>

        <div className="hero-visual">🎥</div>
      </section>

      <section className="section" id="video-library">

        <h2 className="section-title">
          Discover Amazing Videos 🌟
        </h2>

        <p className="section-description">
          Watch, laugh, learn and explore!
        </p>

        <input
          type="text"
          placeholder="🔍 Search videos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: '100%',
            padding: '15px',
            borderRadius: '15px',
            border: '1px solid #ddd',
            marginBottom: '20px'
          }}
        />

        <div style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '20px'
        }}>
          {['All', 'Free', 'Premium'].map((item) => (
            <button
              key={item}
              className="btn btn-primary"
              onClick={() => setPrice(item)}
              style={{
                background: price === item ? '#7928CA' : '#ddd',
                color: price === item ? 'white' : '#10152F'
              }}
            >
              {item}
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
          <option value="Cartoons">Cartoons</option>
          <option value="Education">Education</option>
          <option value="Stories">Stories</option>
          <option value="Learning">Learning</option>
        </select>

        <div className="card-grid">

          {filteredVideos.map((video) => (
            <div className="card" key={video.id}>

              <div className="card-icon">
                {video.emoji}
              </div>

              <h3>{video.title}</h3>

              <p>{video.category}</p>

              <p>
                <strong>Age:</strong> {video.age} years
              </p>

              <p>
                <strong>Duration:</strong> {video.duration}
              </p>

              <span className={`badge ${
                video.price === 'Free'
                  ? 'badge-free'
                  : 'badge-premium'
              }`}>
                {video.price.toUpperCase()}
              </span>

              <div style={{ marginTop: '20px' }}>
                <button
                  className={
                    video.price === 'Free'
                      ? 'btn btn-primary'
                      : 'btn btn-yellow'
                  }
                  onClick={() => alert(
                    video.price === 'Free'
                      ? 'Video player will be connected here.'
                      : 'Ask your parent to unlock this video.'
                  )}
                >
                  {video.price === 'Free'
                    ? 'Watch Now ▶'
                    : 'Ask Parent to Unlock 🔒'}
                </button>
              </div>

            </div>
          ))}

        </div>

        {filteredVideos.length === 0 && (
          <p style={{ textAlign: 'center', marginTop: '30px' }}>
            No videos found.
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

export default Videos;