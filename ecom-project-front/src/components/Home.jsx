import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="page-wrapper">
      {/* Hero Section */}
      <section style={{
        background: '#1f6feb',
        color: '#fff',
        padding: '80px 16px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h1 style={{ fontSize: '2rem', margin: '0 0 16px 0' }}>Welcome to Our Store</h1>
          <p style={{ fontSize: '1.05rem', margin: '0 0 24px 0', opacity: 0.9 }}>
            Discover quality products at unbeatable prices
          </p>
          <Link to="/" style={{
            display: 'inline-block',
            background: '#fff',
            color: '#1f6feb',
            padding: '12px 32px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 600,
            transition: 'transform 0.2s'
          }} onMouseEnter={e => e.target.style.transform = 'scale(1.05)'} onMouseLeave={e => e.target.style.transform = 'scale(1)'}>
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '60px 16px', background: '#f6f7fb' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '1.875rem' }}>Why Choose Us?</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px'
          }}>
            {[
              { title: 'Fast Shipping', desc: 'Delivery in 2-3 business days' },
              { title: 'Secure Payment', desc: '100% secure checkout process' },
              { title: 'Best Price', desc: 'Competitive pricing guaranteed' }
            ].map((feature, i) => (
              <div key={i} style={{
                background: '#fff',
                padding: '24px',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                textAlign: 'center',
                transition: 'transform 0.3s'
              }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '1.125rem' }}>{feature.title}</h3>
                <p style={{ color: '#6b7280', margin: 0 }}>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section style={{ padding: '60px 16px', background: '#fff' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '1.875rem' }}>Our Pricing</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px'
          }}>
            {[
              { plan: 'Basic', price: '$19', features: ['1 Product', 'Standard Support', '3-day Delivery'] },
              { plan: 'Standard', price: '$49', features: ['5 Products', 'Priority Support', '2-day Delivery'] },
              { plan: 'Premium', price: '$99', features: ['Unlimited Products', '24/7 Support', 'Next-day Delivery'] }
            ].map((pkg, i) => (
              <div key={i} style={{
                background: '#f6f7fb',
                padding: '32px',
                borderRadius: '12px',
                textAlign: 'center',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                transition: 'transform 0.3s'
              }} onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'} onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '8px' }}>{pkg.plan}</h3>
                <p style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '16px', color: '#1f6feb' }}>{pkg.price}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#6b7280' }}>
                  {pkg.features.map((f, j) => <li key={j} style={{ marginBottom: '8px' }}>{f}</li>)}
                </ul>
                <Link to="/" style={{
                  display: 'inline-block',
                  marginTop: '16px',
                  background: '#1f6feb',
                  color: '#fff',
                  padding: '10px 24px',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  fontWeight: 600
                }}>Choose Plan</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section style={{ padding: '60px 16px', background: '#f6f7fb' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ textAlign: 'center', marginBottom: '40px', fontSize: '1.875rem' }}>Customer Reviews</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '24px'
          }}>
            {[
              { name: 'Alice', review: 'Amazing quality and super fast delivery!' },
              { name: 'John', review: 'Secure checkout and great customer support.' },
              { name: 'Sophia', review: 'Best prices I’ve found online!' }
            ].map((rev, i) => (
              <div key={i} style={{
                background: '#fff',
                padding: '24px',
                borderRadius: '12px',
                boxShadow: '0 2px 8px rgba(0,0,0,0.05)',
                transition: 'transform 0.3s'
              }} onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'} onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <p style={{ fontStyle: 'italic', marginBottom: '12px', color: '#374151' }}>"{rev.review}"</p>
                <h4 style={{ margin: 0, fontSize: '1rem', color: '#1f6feb' }}>- {rev.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section style={{ padding: '60px 16px', textAlign: 'center' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '1.875rem' }}>Ready to Get Started?</h2>
          <p style={{ color: '#6b7280', marginBottom: '24px' }}>
            Browse our collection of premium products and find exactly what you're looking for.
          </p>
          <Link to="/" style={{
            display: 'inline-block',
            background: '#1f6feb',
            color: '#fff',
            padding: '12px 32px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 600,
            transition: 'background 0.2s'
          }} onMouseEnter={e => e.target.style.background = '#1557c9'} onMouseLeave={e => e.target.style.background = '#1f6feb'}>
            View Products
          </Link>
        </div>
      </section>
    </div>
  )
}
