const Testimonials = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      property: '2 BHK Apartment',
      quote: 'PropertyBoost helped me increase my flat value by ₹8 lakhs with just ₹1.2 lakh investment. The kitchen renovation suggestion was spot on!',
      rating: 5,
      improvement: 'Kitchen Renovation',
      roi: '₹8L increase'
    },
    {
      name: 'Rajesh Kumar',
      location: 'Bangalore',
      property: '3 BHK Villa',
      quote: 'The vendor network is amazing. Found reliable contractors who completed the work on time and within budget. Highly recommended!',
      rating: 5,
      improvement: 'Complete Renovation',
      roi: '₹15L increase'
    },
    {
      name: 'Anita Patel',
      location: 'Delhi',
      property: '1 BHK Apartment',
      quote: 'As a first-time homeowner, PropertyBoost guided me perfectly. The paint and lighting changes made such a huge difference!',
      rating: 5,
      improvement: 'Paint & Lighting',
      roi: '₹3L increase'
    }
  ];

  return (
    <section id="testimonials" style={{ background: '#f9fafb', padding: '4rem 1rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h2 style={{
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            fontWeight: '800',
            color: '#111827',
            marginBottom: '1rem'
          }}>
            Success Stories
          </h2>
          <p style={{
            fontSize: '1.25rem',
            color: '#6b7280'
          }}>
            Real results from real homeowners
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="card hover-lift" style={{
              background: 'white',
              borderRadius: '1rem',
              padding: '2rem',
              position: 'relative'
            }}>
              <div style={{
                display: 'flex',
                marginBottom: '1rem'
              }}>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg key={i} width="20" height="20" fill="#fbbf24" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              <blockquote style={{
                fontSize: '1.1rem',
                color: '#374151',
                lineHeight: '1.6',
                marginBottom: '1.5rem',
                fontStyle: 'italic'
              }}>
                "{testimonial.quote}"
              </blockquote>

              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '1rem',
                borderTop: '1px solid #e5e7eb'
              }}>
                <div>
                  <div style={{
                    fontWeight: '600',
                    color: '#111827',
                    marginBottom: '0.25rem'
                  }}>
                    {testimonial.name}
                  </div>
                  <div style={{
                    fontSize: '0.9rem',
                    color: '#6b7280'
                  }}>
                    {testimonial.property}, {testimonial.location}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{
                    fontSize: '1.1rem',
                    fontWeight: '700',
                    color: '#10b981'
                  }}>
                    {testimonial.roi}
                  </div>
                  <div style={{
                    fontSize: '0.8rem',
                    color: '#6b7280'
                  }}>
                    {testimonial.improvement}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;