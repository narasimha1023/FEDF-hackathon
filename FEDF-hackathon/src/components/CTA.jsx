const CTA = ({ onLoginClick }) => {
  return (
    <section style={{
      background: 'linear-gradient(135deg, #3b82f6, #1d4ed8, #10b981)',
      padding: '4rem 1rem',
      textAlign: 'center',
      color: 'white'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: '800',
          marginBottom: '1rem'
        }}>
          Start Your Property Transformation Today
        </h2>
        <p style={{
          fontSize: '1.25rem',
          opacity: 0.9,
          marginBottom: '2rem',
          lineHeight: '1.6'
        }}>
          Get personalized recommendations in under 2 minutes. No hidden costs, no commitments.
        </p>

        <div style={{
          display: 'flex',
          gap: '1rem',
          justifyContent: 'center',
          flexWrap: 'wrap',
          marginBottom: '2rem'
        }}>
          <button 
            onClick={onLoginClick}
            style={{
            background: 'white',
            color: '#3b82f6',
            padding: '1rem 2rem',
            borderRadius: '0.75rem',
            fontWeight: '600',
            border: 'none',
            cursor: 'pointer',
            fontSize: '1.1rem',
            transition: 'all 0.3s ease'
          }} onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.2)';
          }} onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = 'none';
          }}>
            Get Free Analysis
          </button>
          <button style={{
            background: 'transparent',
            color: 'white',
            padding: '1rem 2rem',
            border: '2px solid white',
            borderRadius: '0.75rem',
            fontWeight: '600',
            cursor: 'pointer',
            fontSize: '1.1rem',
            transition: 'all 0.3s ease'
          }} onMouseOver={(e) => {
            e.target.style.background = 'white';
            e.target.style.color = '#3b82f6';
          }} onMouseOut={(e) => {
            e.target.style.background = 'transparent';
            e.target.style.color = 'white';
          }}>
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
          opacity: 0.8
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            Free consultation
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
              <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>
            </svg>
            No commitment required
          </div>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24" style={{ marginRight: '0.5rem' }}>
              <path d="M13 10V3L4 14h7v7l9-11h-7z"/>
            </svg>
            Instant results
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;