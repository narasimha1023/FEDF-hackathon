const HowItWorks = () => {
  const steps = [
    {
      step: '01',
      title: 'Tell Us About Your Property',
      description: 'Share your property type, location, and budget in under 2 minutes',
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
        </svg>
      )
    },
    {
      step: '02',
      title: 'Get Personalized Recommendations',
      description: 'Receive tailored improvement suggestions with ROI calculations',
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
        </svg>
      )
    },
    {
      step: '03',
      title: 'Connect with Verified Vendors',
      description: 'Get quotes from trusted professionals in your area',
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20a3 3 0 01-3-3v-2a3 3 0 013-3m3-3a3 3 0 110-6 3 3 0 010 6m0 3a3 3 0 016 0v1a3 3 0 01-3 3H7a3 3 0 01-3-3v-1a3 3 0 013-3m3-3h.01"/>
        </svg>
      )
    },
    {
      step: '04',
      title: 'Transform Your Property',
      description: 'Execute improvements and watch your property value increase',
      icon: (
        <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
          <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
        </svg>
      )
    }
  ];

  return (
    <section id="how-it-works" style={{ background: 'white', padding: '4rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '800',
            color: '#111827',
            marginBottom: '1rem'
          }}>
            How It Works
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#6b7280',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Simple 4-step process to boost your property value
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '2rem'
        }}>
          {steps.map((step, index) => (
            <div key={index} style={{
              textAlign: 'center',
              position: 'relative'
            }}>
              <div style={{
                background: 'linear-gradient(135deg, #3b82f6, #10b981)',
                width: '4rem',
                height: '4rem',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1rem',
                color: 'white',
                position: 'relative',
                zIndex: 2
              }}>
                {step.icon}
              </div>
              
              <div style={{
                position: 'absolute',
                top: '2rem',
                right: '-1rem',
                fontSize: '4rem',
                fontWeight: '800',
                color: '#f3f4f6',
                zIndex: 1
              }}>
                {step.step}
              </div>

              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: '#111827',
                marginBottom: '0.5rem'
              }}>
                {step.title}
              </h3>
              <p style={{
                color: '#6b7280',
                lineHeight: '1.6'
              }}>
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;