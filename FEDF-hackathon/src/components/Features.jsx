const Features = () => {
  const features = [
    {
      icon: (
        <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
        </svg>
      ),
      title: 'Smart ROI Calculator',
      description: 'Get precise value increase predictions based on 10,000+ real property transactions across India',
      color: '#3b82f6'
    },
    {
      icon: (
        <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20a3 3 0 01-3-3v-2a3 3 0 013-3m3-3a3 3 0 110-6 3 3 0 010 6m0 3a3 3 0 016 0v1a3 3 0 01-3 3H7a3 3 0 01-3-3v-1a3 3 0 013-3m3-3h.01"/>
        </svg>
      ),
      title: 'Local Expert Network',
      description: 'Connect with verified contractors and get city-specific pricing for all major Indian metros',
      color: '#10b981'
    },
    {
      icon: (
        <svg width="32" height="32" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
      ),
      title: 'Budget-First Approach',
      description: 'Every recommendation fits your budget with flexible payment options and EMI support',
      color: '#8b5cf6'
    }
  ];

  return (
    <section id="features" style={{ background: '#f9fafb', padding: '4rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '800',
            color: '#111827',
            marginBottom: '1rem'
          }}>
            Why PropertyBoost Works
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#6b7280',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Designed specifically for Indian middle-class families with proven strategies
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {features.map((feature, index) => (
            <div key={index} className="card hover-lift" style={{
              background: 'white',
              borderRadius: '1rem',
              padding: '2rem',
              textAlign: 'center'
            }}>
              <div style={{
                background: `linear-gradient(135deg, ${feature.color}, ${feature.color}dd)`,
                width: '4rem',
                height: '4rem',
                borderRadius: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                color: 'white'
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: '#111827',
                marginBottom: '1rem'
              }}>
                {feature.title}
              </h3>
              <p style={{
                color: '#6b7280',
                lineHeight: '1.6'
              }}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;