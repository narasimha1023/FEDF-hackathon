const Stats = () => {
  const stats = [
    { number: '10,000+', label: 'Happy Homeowners', color: '#3b82f6' },
    { number: '₹2.5Cr+', label: 'Value Added', color: '#10b981' },
    { number: '500+', label: 'Verified Vendors', color: '#8b5cf6' },
    { number: '25%', label: 'Avg. Value Increase', color: '#f59e0b' }
  ];

  return (
    <section style={{ background: 'white', padding: '3rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          textAlign: 'center'
        }}>
          {stats.map((stat, index) => (
            <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div style={{
                fontSize: '2.5rem',
                fontWeight: '800',
                color: stat.color,
                marginBottom: '0.5rem'
              }}>
                {stat.number}
              </div>
              <div style={{ color: '#6b7280', fontWeight: '500' }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;