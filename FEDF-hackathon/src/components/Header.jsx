import { useState } from 'react';
import Login from './Login';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <header style={{
      background: 'rgba(255, 255, 255, 0.95)',
      backdropFilter: 'blur(10px)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      borderBottom: '1px solid rgba(0, 0, 0, 0.1)'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '70px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div style={{
            background: 'linear-gradient(135deg, #3b82f6, #10b981)',
            padding: '0.5rem',
            borderRadius: '0.5rem',
            marginRight: '0.75rem'
          }}>
            <svg width="24" height="24" fill="white" viewBox="0 0 24 24">
              <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
            </svg>
          </div>
          <span style={{
            fontSize: '1.5rem',
            fontWeight: '800',
            background: 'linear-gradient(135deg, #3b82f6, #10b981)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}>
            PropertyBoost
          </span>
        </div>

        <nav style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <a href="#features" style={{ color: '#6b7280', fontWeight: '500', textDecoration: 'none' }}>Features</a>
          <a href="#how-it-works" style={{ color: '#6b7280', fontWeight: '500', textDecoration: 'none' }}>How It Works</a>
          <a href="#testimonials" style={{ color: '#6b7280', fontWeight: '500', textDecoration: 'none' }}>Success Stories</a>
          <button 
            onClick={() => setShowLogin(true)}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#6b7280',
              fontWeight: '500',
              cursor: 'pointer',
              fontSize: '0.9rem',
              marginRight: '1rem'
            }}
          >
            Sign In
          </button>
          <button 
            onClick={() => setShowLogin(true)}
            className="btn-primary" 
            style={{ fontSize: '0.9rem', padding: '0.75rem 1.5rem' }}
          >
            Get Started
          </button>
        </nav>
      </div>
      {showLogin && <Login onClose={() => setShowLogin(false)} />}
    </header>
  );
};

export default Header;