import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const products = [
  {
    id: 1,
    name: 'Family Budget Planner',
    icon: '💰',
    category: 'Finance',
    price: 'Free',
    description: 'Organise household expenses and savings.'
  },
  {
    id: 2,
    name: 'Parenting Guide',
    icon: '👩‍👧',
    category: 'Parenting',
    price: 'Premium',
    description: 'Practical guidance for everyday parenting.'
  },
  {
    id: 3,
    name: 'Weekly Meal Planner',
    icon: '🍲',
    category: 'Cooking',
    price: 'Free',
    description: 'Plan meals and organise your weekly cooking.'
  },
  {
    id: 4,
    name: 'Home Management Planner',
    icon: '🏡',
    category: 'Home',
    price: 'Premium',
    description: 'Keep household activities organised.'
  },
  {
    id: 5,
    name: 'Small Business Starter Guide',
    icon: '💼',
    category: 'Business',
    price: 'Premium',
    description: 'Useful resources for starting a small business.'
  },
  {
    id: 6,
    name: 'Daily Productivity Planner',
    icon: '📒',
    category: 'Productivity',
    price: 'Free',
    description: 'Organise your daily tasks and goals.'
  },
  {
    id: 7,
    name: 'Self-Care Journal',
    icon: '🌸',
    category: 'Self-care',
    price: 'Premium',
    description: 'Make time for personal reflection and self-care.'
  },
  {
    id: 8,
    name: 'Children’s Routine Chart',
    icon: '🧸',
    category: 'Parenting',
    price: 'Free',
    description: 'Help organise your children’s daily routines.'
  }
];

function AdultsStore() {
  const [search, setSearch] = useState('');
  const [price, setPrice] = useState('All');
  const [category, setCategory] = useState('All');

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesPrice =
      price === 'All' || product.price === price;

    const matchesCategory =
      category === 'All' || product.category === category;

    return matchesSearch && matchesPrice && matchesCategory;
  });

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">🌌 PROGALAXY</Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/kids">Kids Zone</Link>
          <Link to="/parents">Parent Zone</Link>
        </div>

        <Link to="/login" className="btn btn-primary">
          Sign In
        </Link>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Adults Store 🛍️</h1>

          <p>
            Discover practical digital resources
            designed to make everyday life easier.
            From parenting and family planning
            to business and productivity.
          </p>

          <a href="#products" className="btn btn-yellow">
            Explore Resources
          </a>
        </div>

        <div className="hero-visual">🌸</div>
      </section>

      <section className="section" id="products">

        <h2 className="section-title">
          Discover Useful Resources
        </h2>

        <p className="section-description">
          Digital tools for family, home, business and everyday life.
        </p>

        <input
          type="text"
          placeholder="🔍 Search digital products..."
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
          <option value="Finance">Finance</option>
          <option value="Parenting">Parenting</option>
          <option value="Cooking">Cooking</option>
          <option value="Home">Home Management</option>
          <option value="Business">Business</option>
          <option value="Productivity">Productivity</option>
          <option value="Self-care">Self-care</option>
        </select>

        <div className="card-grid">

          {filteredProducts.map((product) => (
            <div className="card" key={product.id}>

              <div className="card-icon">
                {product.icon}
              </div>

              <h3>{product.name}</h3>

              <p>{product.description}</p>

              <p style={{ marginTop: '10px' }}>
                <strong>Category:</strong> {product.category}
              </p>

              <span className={`badge ${
                product.price === 'Free'
                  ? 'badge-free'
                  : 'badge-premium'
              }`}>
                {product.price.toUpperCase()}
              </span>

              <div style={{ marginTop: '20px' }}>
                <button
                  className={
                    product.price === 'Free'
                      ? 'btn btn-primary'
                      : 'btn btn-yellow'
                  }
                  onClick={() => alert(
                    'Product details and secure digital checkout will be connected here.'
                  )}
                >
                  {product.price === 'Free'
                    ? 'Get Free Resource'
                    : 'View Premium Resource'}
                </button>
              </div>

            </div>
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <p style={{ textAlign: 'center', marginTop: '30px' }}>
            No products found.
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

export default AdultsStore;