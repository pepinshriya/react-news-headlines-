import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { ThemeContext } from '../context/ThemeContext';

const categories = [
  { name: 'business', label: '📊 Business' },
  { name: 'entertainment', label: '🎬 Entertainment' },
  { name: 'health', label: '💊 Health' },
  { name: 'science', label: '🔬 Science' },
  { name: 'sports', label: '🏅 Sports' },
  { name: 'technology', label: '💻 Technology' },
  { name: 'general', label: '🌐 General' },
];

const Home = () => {
  const { darkMode, toggleTheme, colors: theme } = useContext(ThemeContext);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: theme.background,
        padding: '40px 20px',
        fontFamily: '"Segoe UI", sans-serif',
        color: theme.text,
        transition: 'background 0.3s, color 0.3s',
        position: 'relative',
      }}
    >
      {/* Fixed Top Right Buttons */}
      <div
        style={{
          position: 'fixed',
          top: 20,
          right: 30,
          display: 'flex',
          gap: 20,
          zIndex: 1000,
        }}
      >
        <button
          style={{
            fontSize: '1.3rem',
            padding: '8px 14px',
            borderRadius: 8,
            border: `1.5px solid ${theme.text}`,
            backgroundColor: 'transparent',
            color: theme.text,
            cursor: 'pointer',
            minWidth: 50,
            height: 40,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            userSelect: 'none',
          }}
          title="Search"
          aria-label="Search"
        >
          🔍
        </button>

        <button
          onClick={toggleTheme}
          style={{
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: 'none',
            backgroundColor: 'transparent',
            color: theme.text,
            fontSize: '1.6rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            userSelect: 'none',
            transition: 'background-color 0.3s',
          }}
          title="Toggle Theme"
          aria-label="Toggle Theme"
          onMouseEnter={e =>
            (e.currentTarget.style.backgroundColor = darkMode ? '#34495e' : '#e0e0e0')
          }
          onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'transparent')}
        >
          {darkMode ? '🌞' : '🌙'}
        </button>
      </div>

      {/* Header */}
      <div
        style={{
          textAlign: 'center',
          marginTop: 80,
          marginBottom: 40,
        }}
      >
        <img src="/logo.png" alt="Logo" style={{ width: 60, height: 60 }} />
        <h1
          style={{
            fontSize: '3rem',
            fontWeight: 'bold',
            margin: 0,
            letterSpacing: 1,
          }}
        >
          InfoBuzz
        </h1>
        <p
          style={{
            fontSize: '1.1rem',
            fontStyle: 'italic',
            marginTop: 10,
          }}
        >
          Find top trending news anytime, anywhere 🌍
        </p>
      </div>

      {/* Categories Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 20,
          maxWidth: 900,
          margin: 'auto',
        }}
      >
        {categories.map(cat => (
          <Link
            key={cat.name}
            to={`/category/${cat.name}`}
            style={{
              padding: 20,
              backgroundColor: theme.card,
              color: theme.text,
              fontSize: '1.2rem',
              fontWeight: 600,
              textDecoration: 'none',
              borderRadius: 12,
              boxShadow: theme.shadow,
              textAlign: 'center',
              transition: 'transform 0.2s, box-shadow 0.2s',
              userSelect: 'none',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 6px 14px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = theme.shadow;
            }}
          >
            {cat.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
