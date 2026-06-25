import { BrowserRouter, Routes, Route } from "react-router-dom"
import { CartProvider } from "./context/CartContext"
import Products from "./components/Products"
import ProductDetails from "./components/ProductDetails"
import About from "./components/About"
import Header from "./components/Header"
import Footer from "./components/Footer"
import Contact from "./components/Contact"
import "../Product.css"

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <Header />
        
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/product/:id" element={<ProductDetails />} />
        </Routes>

        <Footer />
      </CartProvider>
    </BrowserRouter>
  )
}

export default App