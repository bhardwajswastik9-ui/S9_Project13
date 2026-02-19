import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data.products))
      .catch((err) => console.error(err))
  }, [])

  return (
    <div className="container">
      <h1 className="title">🛍️ Product Dashboard</h1>

      <div className="grid">
        {products.map((prod) => (
          <div className="card" key={prod.id}>
            <div className="img-wrapper">
              <img src={prod.thumbnail} alt={prod.title} />
              <span className="badge">-{Math.round(prod.discountPercentage)}%</span>
            </div>

            <h3>{prod.title}</h3>
            <p className="price">₹ {prod.price * 10}</p>

            <div className="info">
              <p><span>Category</span> {prod.category}</p>
              <p><span>Brand</span> {prod.brand}</p>
              <p><span>Rating</span> {prod.rating} ⭐</p>
              <p><span>Stock</span> {prod.stock}</p>
              <p><span>Return</span> 7 Days</p>
              <p><span>Shipping</span> Free 🚚</p>
            </div>

            <button className="btn">Add to Cart 🛒</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App
