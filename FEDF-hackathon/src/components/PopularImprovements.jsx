const PopularImprovements = () => {
  const improvements = [
    {
      title: 'Fresh Paint',
      budget: '₹15K - ₹30K',
      roi: '+5% Value',
      color: '#3b82f6',
      description: 'Instantly refresh your home with modern colors'
    },
    {
      title: 'LED Lighting',
      budget: '₹8K - ₹20K',
      roi: '+3% Value',
      color: '#10b981',
      description: 'Energy-efficient lighting reduces bills'
    },
    {
      title: 'Kitchen Upgrade',
      budget: '₹80K - ₹1.5L',
      roi: '+15% Value',
      color: '#8b5cf6',
      description: 'Modern kitchen significantly boosts appeal'
    },
    {
      title: 'Bathroom Renovation',
      budget: '₹40K - ₹80K',
      roi: '+8% Value',
      color: '#f59e0b',
      description: 'Updated fixtures create lasting impression'
    }
  ];

  return (
    <section style={{ background: 'white', padding: '4rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '800',
            color: '#111827',
            marginBottom: '1rem'
          }}>
            Most Popular Improvements
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#6b7280'
          }}>
            High-impact upgrades that deliver maximum value
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}>
          {improvements.map((improvement, index) => (
            <div key={index} style={{
              background: `linear-gradient(135deg, ${improvement.color}15, ${improvement.color}25)`,
              padding: '2rem',
              borderRadius: '1rem',
              border: `1px solid ${improvement.color}30`,
              transition: 'all 0.3s ease'
            }} className="hover-lift">
              <h3 style={{
                fontSize: '1.25rem',
                fontWeight: '700',
                color: '#111827',
                marginBottom: '0.5rem'
              }}>
                {improvement.title}
              </h3>
              <div style={{
                fontSize: '0.9rem',
                color: '#6b7280',
                marginBottom: '1rem'
              }}>
                {improvement.budget}
              </div>
              <div style={{
                display: 'inline-block',
                background: improvement.color,
                color: 'white',
                padding: '0.25rem 0.75rem',
                borderRadius: '1rem',
                fontSize: '0.8rem',
                fontWeight: '600',
                marginBottom: '1rem'
              }}>
                {improvement.roi}
              </div>
              <p style={{
                color: '#6b7280',
                fontSize: '0.9rem',
                lineHeight: '1.5'
              }}>
                {improvement.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PopularImprovements;