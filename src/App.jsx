import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import './style.css'


function App() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container header-container">
          <h1 className="logo">ShopEase</h1>
          <nav className="nav">
            <a href="#">Home</a>
            <a href="#">Shop</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
          <div className="cart-icon">🛒</div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-text">
            <h2>Discover Your Style</h2>
            <p>Shop the latest trends and elevate your wardrobe.</p>
            <button className="btn1">Shop Now</button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=500&q=80"
            alt="Fashion"
            className="hero-img"
          />
        </div>
      </section>

      {/* Products Section */}
      <section className="products">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>
          <div className="product-grid">
            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80"
                alt="Watch"
              />
              <h3>Classic Watch</h3>
              <p>$120</p>
              <button className="btn">Add to Cart</button>
            </div>

            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=400&q=80"
                alt="Sneakers"
              />
              <h3>Urban Sneakers</h3>
              <p>$89</p>
              <button className="btn">Add to Cart</button>
            </div>

            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=400&q=80"
                alt="Sunglasses"
              />
              <h3>Retro Shades</h3>
              <p>$59</p>
              <button className="btn">Add to Cart</button>
            </div>

            <div className="product-card">
              <img
                src="https://images.unsplash.com/photo-1652432977576-0695667efedc?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fExlYXRoZXIlMjBCYWNrcGFja3xlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600"
                alt="Backpack"
              />
              <h3>Leather Backpack</h3>
              <p>$150</p>
              <button className="btn">Add to Cart</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-container">
          <p>© 2025 ShopEase. All rights reserved.</p>
          <div className="socials">
            <a href="#">Instagram</a>
            <a href="#">Twitter</a>
            <a href="#">Facebook</a>
          </div>
        </div>
      </footer>
    </>
  );
}

export default App;
