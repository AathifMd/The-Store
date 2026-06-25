import React from 'react'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <h3>About</h3>
          <p className="muted">We provide quality products and services to our customers worldwide.</p>
        </div>

        <div>
          <h3>Links</h3>
          <ul className="footer-list">
            <li><Link to="/">Products</Link></li>
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/about">About</Link></li>
          </ul>
        </div>

        <div>
          <h3>Support</h3>
          <ul className="footer-list">
            <li><Link to="/contact">Contact</Link></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#privacy">Privacy</a></li>
          </ul>
        </div> 

        <div>
          <h3>Connect</h3>
          <ul className="footer-list">
            <li><a href="#facebook">Facebook</a></li>
            <li><a href="#twitter">Twitter</a></li>
            <li><a href="#instagram">Instagram</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2024 Store. All rights reserved.</p>
      </div>
    </footer>
  )
}
