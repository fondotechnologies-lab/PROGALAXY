import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function KidsZone() {
  const [selectedAge, setSelectedAge] = useState(
    localStorage.getItem('progalaxy_age') || ''
  );

  const ages = [
    { age: '2–3', emoji: '🐣', label: 'Little Explorers' },
    { age: '4–5', emoji: '🧸', label: 'Little Learners' },
    { age: '6–7', emoji: '🌈', label: 'Young Adventurers' },
    { age: '8–9', emoji: '🚀', label: 'Space Explorers' },
    { age: '10–12', emoji: '🪐', label: 'Galaxy Explorers' },
    { age: '13–15', emoji: '🌟', label: 'Teen Creators' }
  ];

  const chooseAge = (age) => {
    setSelectedAge(age);
    localStorage.setItem('progalaxy_age', age);
  };

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">🌌 PROGALAXY</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/games">Games</Link>
          <Link to="/videos">Videos</Link>
          <Link to="/creative">Creative Place</Link>
        </div>

        <Link to="/parents" className="btn btn-primary">
          Parents
        </Link>
      </nav>

      <section className="hero">
        <span className="star" style={{ top: '15%', left: '12%' }}>✨</span>
        <span className="star" style={{ top: '75%', right: '15%' }}>⭐</span>

        <div className="hero-content">
          <h1>
            Hey, Explorer! 🚀
          </h1>

          <p>
            Welcome to your very own universe of games,
            cartoons, learning and creativity!
          </p>

          <a href="#choose-age" className="btn btn-yellow">
            Let's Explore!
          </a>
        </div>

        <div className="hero-visual">👾</div>
      </section>

      <section className="section" id="choose-age">

        <h2 className="section-title">
          How old are you? 🌟
        </h2>

        <p className="section-description">
          Choose your age to discover activities made for you!
        </p>

        <div className="age-grid">
          {ages.map((item) => (
            <button
              key={item.age}
              className="age-card"
              onClick={() => chooseAge(item.age)}
              style={{
                borderColor:
                  selectedAge === item.age ? '#7928CA' : 'transparent',
                background:
                  selectedAge === item.age ? '#F0E5FF' : 'white'
              }}
            >
              <div style={{ fontSize: '40px' }}>
                {item.emoji}
              </div>

              <div>{item.age} Years</div>

              <small>{item.label}</small>
            </button>
          ))}
        </div>

        {selectedAge && (
          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <h3>Awesome! 🎉</h3>

            <p>
              Your selected age group is {selectedAge} years.
            </p>

            <Link to="/games" className="btn btn-primary">
              Explore Your Games 🚀
            </Link>
          </div>
        )}

      </section>

      <section className="section">

        <h2 className="section-title">
          Explore Your Favourite Places
        </h2>

        <div className="card-grid">

          <Link to="/games" className="card">
            <div className="card-icon">🎮</div>
            <h3>Game Place</h3>
            <p>Play exciting free and premium games.</p>
          </Link>

          <Link to="/videos" className="card">
            <div className="card-icon">🎬</div>
            <h3>Video Place</h3>
            <p>Watch cartoons, stories and fun videos.</p>
          </Link>

          <Link to="/creative" className="card">
            <div className="card-icon">🎨</div>
            <h3>Creative Place</h3>
            <p>Draw, colour and create something amazing.</p>
          </Link>

        </div>

      </section>

      <footer className="footer">
        <h2>🌌 PROGALAXY</h2>
        <p>Your universe of fun starts here!</p>
      </footer>
    </>
  );
}

export default KidsZone;