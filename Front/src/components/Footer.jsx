import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const isLoggedIn = !!localStorage.getItem('token');
  const currentYear = new Date().getFullYear();

  const linkStyle = {
    color: '#cbd5e1',
    fontSize: '0.92rem',
    transition: 'color 0.2s ease',
    textDecoration: 'none',
    display: 'inline-block',
    padding: '0.2rem 0',
  };

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-primary)',
        color: 'var(--color-white)',
        padding: '3.5rem 0 2rem',
        borderTop: '1px solid rgba(192, 160, 98, 0.25)',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2.5rem',
            marginBottom: '2.5rem',
          }}
        >
          <div>
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.4rem',
                fontWeight: 700,
                color: 'var(--color-secondary)',
                marginBottom: '0.75rem',
              }}
            >
              Canon Ball Fashions
            </p>
            <p
              style={{
                color: '#cbd5e1',
                fontSize: '0.92rem',
                lineHeight: 1.6,
                maxWidth: '280px',
              }}
            >
              Curated premium cotton, silk, and modern apparel crafted for timeless elegance and everyday comfort.
            </p>
          </div>

          <nav aria-label="Shop categories">
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.1rem',
                fontWeight: 600,
                color: 'var(--color-white)',
                marginBottom: '0.75rem',
              }}
            >
              Collections
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <li><Link to="/collections" style={linkStyle}>All Collections</Link></li>
              <li><Link to="/collections?category=Men" style={linkStyle}>Men&apos;s Collection</Link></li>
              <li><Link to="/collections?category=Women" style={linkStyle}>Women&apos;s Collection</Link></li>
              <li><Link to="/collections?category=Kids" style={linkStyle}>Kids&apos; Collection</Link></li>
            </ul>
          </nav>

          <nav aria-label="Company and account links">
            <p
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: '1.1rem',
                fontWeight: 600,
                color: 'var(--color-white)',
                marginBottom: '0.75rem',
              }}
            >
              Explore
            </p>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <li><Link to="/" style={linkStyle}>Home</Link></li>
              <li><Link to="/about" style={linkStyle}>About Us</Link></li>
              {isLoggedIn ? (
                <>
                  <li><Link to="/favorites" style={linkStyle}>Favorites</Link></li>
                  <li><Link to="/cart" style={linkStyle}>Shopping Cart</Link></li>
                  <li><Link to="/profile" style={linkStyle}>My Profile</Link></li>
                </>
              ) : (
                <>
                  <li><Link to="/login" style={linkStyle}>Log In</Link></li>
                  <li><Link to="/signup" style={linkStyle}>Create Account</Link></li>
                </>
              )}
            </ul>
          </nav>
        </div>

        <div
          style={{
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            paddingTop: '1.5rem',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            color: '#94a3b8',
            fontSize: '0.85rem',
          }}
        >
          <span>&copy; {currentYear} Canon Ball Fashions. All rights reserved.</span>
          <span>Handcrafted Apparel &amp; Fine Fabrics</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
