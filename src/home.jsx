import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">🌌 PROGALAXY</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/kids">Kids Zone</Link>
          <Link to="/adults">Adults Store</Link>
          <Link to="/parents">Parent Zone</Link>
        </div>

        <Link to="/login" className="btn btn-primary">
          Sign In
        </Link>
      </nav>

      <section className="hero">

        <span className="star" style={{top: '15%', left: '10%'}}>✨</span>
        <span className="star" style={{top: '70%', left: '45%'}}>⭐</span>
        <span className="star" style={{top: '20%', right: '12%'}}>✨</span>

        <div className="hero-content">
          <h1>
            Welcome to<br />
            PROGALAXY!
          </h1>

          <p>
            A universe of fun, learning and creativity.
            Discover exciting games, amazing videos,
            creative activities and useful digital resources.
          </p>

          <Link to="/kids" className="btn btn-yellow">
            Explore Kids Zone 🚀
          </Link>
        </div>

        <div className="hero-visual">
          🪐
        </div>

      </section>

      <section className="section">

        <h2 className="section-title">
          Explore Our Universe 🌟
        </h2>

        <p className="section-description">
          Discover something exciting in every corner.
        </p>

        <div className="card-grid">

          <Link to="/kids" className="card">
            <div className="card-icon">🚀</div>
            <h3>Kids Zone</h3>
            <p>
              Play games, watch videos and discover
              exciting learning adventures.
            </p>
          </Link>

          <Link to="/adults" className="card">
            <div className="card-icon">🛍️</div>
            <h3>Adults Store</h3>
            <p>
              Discover digital planners, parenting
              resources and useful everyday tools.
            </p>
          </Link>

          <Link to="/parents" className="card">
            <div className="card-icon">👨‍👩‍👧</div>
            <h3>Parent Zone</h3>
            <p>
              Manage your children's profiles,
              purchases and activities.
            </p>
          </Link>

        </div>
      </section>

      <section className="section">
        <h2 className="section-title">
          What's Waiting for You? 🎉
        </h2>

        <div className="card-grid">

          <Link to="/games" className="card">
            <div className="card-icon">🎮</div>
            <h3>Game Place</h3>
            <p>Enjoy free and premium browser games.</p>
          </Link>

          <Link to="/videos" className="card">
            <div className="card-icon">🎬</div>
            <h3>Video Place</h3>
            <p>Discover cartoons, stories and learning videos.</p>
          </Link>

          <Link to="/creative" className="card">
            <div className="card-icon">🎨</div>
            <h3>Creative Place</h3>
            <p>Draw, colour and explore your imagination.</p>
          </Link>

        </div>
      </section>

      <footer className="footer">
        <h2>🌌 PROGALAXY</h2>

        <p>A Universe of Fun, Learning & Creativity.</p>

        <p>© {new Date().getFullYear()} PROGALAXY. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;