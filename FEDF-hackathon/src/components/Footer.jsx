const Footer = () => {
  return (
    <footer style={{ background: '#111827', color: 'white' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '3rem 1rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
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
              <span style={{ fontSize: '1.5rem', fontWeight: '800' }}>PropertyBoost</span>
            </div>
            <p style={{ color: '#9ca3af', marginBottom: '1.5rem', lineHeight: '1.6' }}>
              Helping Indian middle-class families increase their property value through smart, 
              budget-friendly home improvements.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                <a key={social} href="#" style={{
                  background: '#374151',
                  padding: '0.5rem',
                  borderRadius: '0.5rem',
                  color: '#9ca3af',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease'
                }} onMouseOver={(e) => {
                  e.target.style.background = '#4b5563';
                  e.target.style.color = 'white';
                }} onMouseOut={(e) => {
                  e.target.style.background = '#374151';
                  e.target.style.color = '#9ca3af';
                }}>
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Quick Links</h3>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {['Get Recommendations', 'How It Works', 'Success Stories', 'Find Vendors'].map((link) => (
                <li key={link} style={{ marginBottom: '0.5rem' }}>
                  <a href="#" style={{
                    color: '#9ca3af',
                    textDecoration: 'none',
                    transition: 'color 0.3s ease'
                  }} onMouseOver={(e) => e.target.style.color = 'white'} 
                     onMouseOut={(e) => e.target.style.color = '#9ca3af'}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '1rem' }}>Contact Us</h3>
            <div style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
              <div style={{ marginBottom: '0.5rem' }}>📧 support@propertyboost.in</div>
              <div style={{ marginBottom: '0.5rem' }}>📞 +91 98765 43210</div>
              <div>📍 Mumbai, India</div>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid #374151',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{ color: '#9ca3af', fontSize: '0.9rem' }}>
            © 2024 PropertyBoost. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link) => (
              <a key={link} href="#" style={{
                color: '#9ca3af',
                textDecoration: 'none',
                fontSize: '0.9rem',
                transition: 'color 0.3s ease'
              }} onMouseOver={(e) => e.target.style.color = 'white'} 
                 onMouseOut={(e) => e.target.style.color = '#9ca3af'}>
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;