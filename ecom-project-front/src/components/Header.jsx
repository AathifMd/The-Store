import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import './Header.css'

export default function Header() {
  const { getTotalItems } = useContext(CartContext);
  const cartCount = getTotalItems();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo">THE STORE</Link>

        <nav className="nav-links">
          <Link to="/" className="nav-link">Products</Link>
          <Link to="/about" className="nav-link">About</Link>
          <Link to="/contact" className="nav-link">Contact</Link>
          <button className="cart-btn">Cart ({cartCount})</button>
        </nav> 
      </div>
    </header>
  )
}
