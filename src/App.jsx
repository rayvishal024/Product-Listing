import { useState } from 'react'
import './App.css'

// Logic remains the same, but I've cleaned up the structure
const response = await fetch('https://api.freeapi.app/api/v1/public/randomproducts')
const data = await response.json()
const products = data.data.data;

function App() {
  return (
    <div className="container">

      {/* header */}
      <header>
        <h1>Marketplace<span>Explorer</span></h1>
        <p className="subtitle">Premium Product Inventory</p>
      </header>

      <div className="product-grid">

        {/* product cards */}
        {products.map((product) => (

          <div key={product.id} className="product-card">

            {/* image section */}
            <div className="image-wrapper">
              <img src={product.thumbnail} alt={product.title} className="main-thumb" />
              <span className="category-tag">{product.category}</span>
            </div>

            {/* content section */}
            <div className="card-content">
              <div className="brand-line">{product.brand}</div>

              {/* product title */}
              <h2>{product.title}</h2>

              {/* product stats */}
              <div className="stats-row">
                <span className="rating">★ {product.rating}</span>
                <span className="stock">{product.stock} in stock</span>
              </div>

              {/* product description */}
              <p className="description">{product.description}</p>

              {/* price section */}
              <div className="price-section">
                <div className="price-group">
                  <span className="price">₹{product.price}</span>
                  <span className="discount">-{product.discountPercentage}%</span>
                </div>
              </div>

              {/* gallery preview */}
              <div className="gallery">
                {product.images.slice(0, 4).map((image, index) => (
                  <img key={index} src={image} alt="preview" />
                ))}
                
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App