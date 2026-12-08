import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';
import SEO from '../components/SEO';

const NotFound = () => {
  return (
    <>
      <SEO
        title="Page Not Found (404) | Canon Ball Fashions"
        description="The page you are looking for could not be found. Browse Canon Ball Fashions collections or return to the homepage."
        canonicalPath="/404"
        robots="noindex, follow"
      />
      <Navbar />
      <main
        style={{
          minHeight: '80vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '7rem 1.5rem 4rem',
          background: 'var(--color-background)',
          textAlign: 'center',
        }}
      >
        <div className="container" style={{ maxWidth: '600px' }}>
          <p
            style={{
              fontSize: '1rem',
              fontWeight: 600,
              color: 'var(--color-secondary)',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '0.75rem',
            }}
          >
            404 Error
          </p>
          <h1
            style={{
              fontSize: '3rem',
              fontFamily: "'Playfair Display', serif",
              color: 'var(--color-primary)',
              marginBottom: '1rem',
            }}
          >
            Page Not Found
          </h1>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--color-text-light)',
              lineHeight: 1.7,
              marginBottom: '2rem',
            }}
          >
            We could not find the page you requested. It may have been moved or removed. Explore our latest apparel collections or head back to the homepage.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/">
              <Button variant="primary">Back to Home</Button>
            </Link>
            <Link to="/collections">
              <Button variant="secondary">Browse Collections</Button>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default NotFound;
