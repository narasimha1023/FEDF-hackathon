const Hero = ({ onLoginClick }) => {
  return (
    <section style={{
      background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #f0fdf4 100%)',
      padding: '4rem 1rem',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          background: '#dbeafe',
          color: '#1e40af',
          padding: '0.5rem 1rem',
          borderRadius: '2rem',
          display: 'inline-flex',
          alignItems: 'center',
          marginBottom: '2rem',
          fontSize: '0.9rem',
          fontWeight: '500'
        }}>
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
            <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
          </svg>
          Trusted by 10,000+ Indian Homeowners
        </div>

        <h1 style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          fontWeight: '800',
          lineHeight: '1.1',
          marginBottom: '1.5rem',
          color: '#111827'
        }}>
          Increase Your Property Value by{' '}
          <span className="gradient-text">15-25%</span>
        </h1>

        <p style={{
          fontSize: '1.25rem',
          color: '#6b7280',
          maxWidth: '600px',
          margin: '0 auto 2rem',
          lineHeight: '1.6'
        }}>
          Smart, budget-friendly home improvements designed specifically for Indian middle-class families. 
          Get expert recommendations starting from just ₹10,000.
        </p>

        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '3rem'
        }}>
          <button 
            onClick={onLoginClick}
            className="btn-primary" 
            style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}
          >
            Get Free Analysis
          </button>
          <button className="btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
            View Success Stories
          </button>
        </div>

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
          fontSize: '0.9rem',
          color: '#6b7280'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <svg width="16" height="16" fill="#10b981" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            Verified Vendors
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <svg width="16" height="16" fill="#3b82f6" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
              <path d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
            </svg>
            Budget Calculator
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <svg width="16" height="16" fill="#f59e0b" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
              <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
            Expert Guidance
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;