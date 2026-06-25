import React, { useContext, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CartContext } from '../context/CartContext'
import { products } from '../data/ProductData'
import "../../Product.css"

export default function ProductDetails() {
    const { id } = useParams();
    const { addToCart } = useContext(CartContext);
    const quantityRef = useRef(null);
    const product = products.find((p) => p._id === id);

    if (!product) {
      return (
        <div className="page-wrapper">
          <div className="container text-center">
            <h2>Product not found</h2>
            <Link to="/" className="btn btn-ghost">Back to the products</Link>
          </div>
        </div>
      )
    }

    const handleAddToCart = () => {
      const quantity = parseInt(quantityRef.current.value);
      if (quantity > 0) {
        addToCart(product, quantity);
        quantityRef.current.value = 1;
        alert(`${product.name} added to cart!`);
      }
    };

  return (
   <div className="page-wrapper">
   <div className="container product-details">
      <div>
        <div className="gallery">
          <img src={product.image} alt={product.name} />
        </div>
      </div>

      <aside className="details-panel">
        <h1 className="details-title">{product.name}</h1>
        <div className="details-price">₹{product.price}</div>
        <p className="details-desc">{product.description}</p>
        <p className="details-long">{product.longDescription}</p>

        <ul className="spec-list">
          <li>SKU: {product._id}</li>
          <li>Availability: In stock</li>
        </ul>

        <div className="quantity-row">
          <input className="qty-input" type="number" defaultValue={1} min={1} ref={quantityRef} />
          <button className="btn btn-primary" onClick={handleAddToCart}>Add to cart</button>
        </div>

        <div className="review-section">
          <h2>Reviews</h2>
          {product.reviews?.length ? (
            <ul className="review-list">
              {product.reviews.map((review, index) => (
                <li key={index} className="review-item">
                  <strong>{review.user}</strong>
                  <span className="review-rating">{Array.from({ length: review.rating }, (_, i) => '★').join('')}</span>
                  <p>{review.comment}</p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="review-empty">No reviews yet.</p>
          )}
        </div>
      </aside>
   </div>
   </div>
  )
}