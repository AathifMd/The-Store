import React from 'react'

export default function Contact() {
  return (
    <div className="page-wrapper">
      <div className="container">
        <section className="page-hero">
          <h1>Contact Us</h1>
          <p>Get in touch with our support team and let us know how we can help.</p>
        </section>

        <section className="page-section contact-grid">
          <form className="contact-form">
            <label>Name</label>
            <input type="text" />
            <label>Email</label>
            <input type="email" />
            <label>Message</label>
            <textarea />
            <button className="btn btn-primary" type="button">Send</button>
          </form>

          <aside className="contact-details">
            <h2>Contact Details</h2>
            <p><strong>Email:</strong> support@store.com</p>
            <p><strong>Phone:</strong> +1-800-STORE-123</p>
            <p><strong>Address:</strong> 123 Main St, City, State 12345</p>
          </aside>
        </section>
      </div>
    </div>
  )
}
