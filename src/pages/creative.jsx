import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';

function Creative() {
  const canvasRef = useRef(null);
  const [color, setColor] = useState('#7928CA');
  const [brushSize, setBrushSize] = useState(5);
  const [drawing, setDrawing] = useState(false);

  const colors = [
    '#7928CA',
    '#28B8F5',
    '#FFD43B',
    '#FF69B4',
    '#FF8736',
    '#1FAA80',
    '#10152F',
    '#FFFFFF'
  ];

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    const x = (e.clientX - rect.left) * canvas.width / rect.width;
    const y = (e.clientY - rect.top) * canvas.height / rect.height;

    canvas.setPointerCapture(e.pointerId);

    ctx.beginPath();
    ctx.moveTo(x, y);
    setDrawing(true);
  };

  const draw = (e) => {
    if (!drawing) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();

    const x = (e.clientX - rect.left) * canvas.width / rect.width;
    const y = (e.clientY - rect.top) * canvas.height / rect.height;

    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.strokeStyle = color;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const downloadDrawing = () => {
    const canvas = canvasRef.current;
    const link = document.createElement('a');

    link.download = 'my-progalaxy-art.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const activities = [
    {
      icon: '🦁',
      title: 'Draw an Animal',
      description: 'Create your favourite animal.'
    },
    {
      icon: '🌈',
      title: 'Colour the Rainbow',
      description: 'Explore beautiful colours.'
    },
    {
      icon: '🚀',
      title: 'Design a Spaceship',
      description: 'Imagine your own spaceship.'
    },
    {
      icon: '🏡',
      title: 'Build Your Dream House',
      description: 'Design your dream home.'
    }
  ];

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">🌌 PROGALAXY</Link>

        <div className="nav-links">
          <Link to="/kids">Kids Zone</Link>
          <Link to="/games">Games</Link>
          <Link to="/videos">Videos</Link>
          <Link to="/parents">Parents</Link>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Creative Place 🎨</h1>

          <p>
            Let your imagination shine!
            Draw, paint, colour and create
            something amazing.
          </p>

          <a href="#drawing" className="btn btn-yellow">
            Start Creating!
          </a>
        </div>

        <div className="hero-visual">🖌️</div>
      </section>

      <section className="section" id="drawing">

        <h2 className="section-title">
          My Drawing Studio 🖍️
        </h2>

        <p className="section-description">
          Create your own masterpiece!
        </p>

        <div className="card">

          <h3>Choose Your Colours</h3>

          <div style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            margin: '20px 0'
          }}>
            {colors.map((item) => (
              <button
                key={item}
                onClick={() => setColor(item)}
                aria-label={`Choose ${item}`}
                style={{
                  width: '35px',
                  height: '35px',
                  borderRadius: '50%',
                  background: item,
                  border: color === item
                    ? '4px solid #10152F'
                    : '2px solid #ddd'
                }}
              />
            ))}
          </div>

          <h3>Brush Size</h3>

          <input
            type="range"
            min="2"
            max="25"
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
          />

          <p>{brushSize}px</p>

          <div style={{
            display: 'flex',
            gap: '10px',
            flexWrap: 'wrap',
            margin: '20px 0'
          }}>
            <button
              className="btn btn-primary"
              onClick={() => setColor('#FFFFFF')}
            >
              Eraser
            </button>

            <button
              className="btn btn-yellow"
              onClick={clearCanvas}
            >
              Clear
            </button>

            <button
              className="btn btn-primary"
              onClick={downloadDrawing}
            >
              Download My Art ⬇
            </button>
          </div>

          <canvas
            ref={canvasRef}
            width={900}
            height={420}
            onPointerDown={startDrawing}
            onPointerMove={draw}
            onPointerUp={stopDrawing}
            onPointerCancel={stopDrawing}
            onPointerLeave={stopDrawing}
            style={{
              width: '100%',
              height: 'auto',
              background: 'white',
              border: '2px dashed #7928CA',
              borderRadius: '15px',
              touchAction: 'none',
              cursor: 'crosshair'
            }}
          />

          <p style={{ marginTop: '10px', color: '#777' }}>
            Use your finger or mouse to draw!
          </p>

        </div>
      </section>

      <section className="section">

        <h2 className="section-title">
          Creative Challenges 🌟
        </h2>

        <p className="section-description">
          Choose a challenge and bring your ideas to life.
        </p>

        <div className="card-grid">

          {activities.map((activity) => (
            <div className="card" key={activity.title}>
              <div className="card-icon">
                {activity.icon}
              </div>

              <h3>{activity.title}</h3>

              <p>{activity.description}</p>

              <button
                className="btn btn-primary"
                style={{ marginTop: '20px' }}
                onClick={() => alert(
                  'This creative challenge will be available soon!'
                )}
              >
                Start Challenge
              </button>
            </div>
          ))}

        </div>

      </section>

      <footer className="footer">
        <h2>🌌 PROGALAXY</h2>
        <p>A Universe of Fun, Learning & Creativity.</p>
      </footer>
    </>
  );
}

export default Creative;