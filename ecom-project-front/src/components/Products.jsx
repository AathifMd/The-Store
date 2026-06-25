import {useEffect,useState} from 'react'
import {Link} from 'react-router-dom'
export default function Product(){
const [products,setProduct]=useState([])
async function getdata(){
  const data=await fetch("http://localhost:5000/api/products")
  const result=await data.json()
  setProduct(result)
}
useEffect(()=>{
  getdata()
},[])
return(
   <div>
      <h2>Products</h2>

      <div className="products-grid">
        {products.map((product) => (
          <Link key={product._id} to={`/product/${product._id}`} className="product-link">
            <div className="product-card">
              <div className="product-media">
                <img src="https://picsum.photos/200?random=2${item.image}" alt={product.name} />
              </div>
              <div className="product-body">
                <h4 className="product-title">{product.name}</h4>
                <div className="product-meta">
                  <span className="product-price">{product.price || "$199"}</span>
                  <span className="product-review">{product.rating ? `${product.rating} ★` : "4.2 ★"}</span>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="products-grid">
        <Link to="/product/8" className="product-link">
          <article className="product-card">
            <div className="product-media">
              <img src="https://picsum.photos/400?random=11" alt="Sunrise Monitor" />
            </div>
            <div className="product-body">
              <h4 className="product-title">Sunrise Monitor</h4>
              <div className="product-meta">
                <span className="product-price">$229</span>
                <span className="product-review">4.7 ★</span>
              </div>
            </div>
          </article>
        </Link>

        <Link to="/product/7" className="product-link">
          <article className="product-card">
            <div className="product-media">
              <img src="https://picsum.photos/400?random=12" alt="Urban Speaker" />
            </div>
            <div className="product-body">
              <h4 className="product-title">Urban Speaker</h4>
              <div className="product-meta">
                <span className="product-price">$149</span>
                <span className="product-review">4.5 ★</span>
              </div>
            </div>
          </article>
        </Link>

        <Link to="/product/3" className="product-link">
          <article className="product-card">
            <div className="product-media">
              <img src="https://picsum.photos/400?random=13" alt="Voyager Headphones" />
            </div>
            <div className="product-body">
              <h4 className="product-title">Voyager Headphones</h4>
              <div className="product-meta">
                <span className="product-price">$99</span>
                <span className="product-review">4.6 ★</span>
              </div>
            </div>
          </article>
        </Link>

        <Link to="/product/9" className="product-link">
          <article className="product-card">
            <div className="product-media">
              <img src="https://picsum.photos/400?random=14" alt="Glow Desk Lamp" />
            </div>
            <div className="product-body">
              <h4 className="product-title">Glow Desk Lamp</h4>
              <div className="product-meta">
                <span className="product-price">$59</span>
                <span className="product-review">4.4 ★</span>
              </div>
            </div>
          </article>
        </Link>
      </div>
    </div>
  );

}