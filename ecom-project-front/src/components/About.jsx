import React from 'react'

export default function About() {
  return (
    <div className="page-wrapper">
      <div className="container">
        <section className="page-hero">
          <h1>About Our Store</h1>
          <p>Your trusted online marketplace for quality products</p>
        </section>

        <section className="page-section">
          <h2>Our Story</h2>
          <p>Founded in 2020, our store was created with a simple mission: to provide quality products at affordable prices with exceptional customer service. We started as a small team with a big dream, and today we serve thousands of satisfied customers worldwide.</p>
        </section>

        <section className="page-section">
          <h2>Our Mission</h2>
          <p>We believe in making quality shopping accessible to everyone. Our mission is to offer a seamless online shopping experience with a diverse range of products, competitive prices, and world-class customer support.</p>
        </section>

        <section className="page-section">
          <h2>Our Values</h2>
          <ul>
            <li><strong>Quality:</strong> We carefully curate every product to ensure the best quality.</li>
            <li><strong>Integrity:</strong> Honest pricing and transparent business practices.</li>
            <li><strong>Customer First:</strong> Your satisfaction is our top priority.</li>
            <li><strong>Innovation:</strong> Continuously improving our platform and services.</li>
            <li><strong>Community:</strong> Building a trusted community of shoppers and sellers.</li>
          </ul>
        </section>
      </div>
    </div>
  )
}
