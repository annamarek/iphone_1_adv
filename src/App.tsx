import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">
      <div className="product-card">
        <div className="icon-container">
          <svg
            className="product-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor">
            <path d="C:\Users\Admin\Desktop\web_unic\my-info-app\weights.png" />
          </svg> 
          <img
            src="/weights.png" 
            alt="Weights icon"
            className="product-icon"
          />
        </div>

        <img
          className="product-image"
          src="https://yellow.ua/media/catalog/product/cache/9/image/508x508/9df78eab33525d08d6e5fb8d27136e95/5/9/594364394_3.jpg"
          alt="Apple iPhone 17 Pro Max in Cosmic Orange"
        />

        <h1 className="product-title">
          Apple iPhone 17 Pro Max <br /> 2TB (Cosmic Orange)
        </h1>

        <div className="price-container">
          <span className="price">123 999</span>
          <span className="currency">грн</span>
        </div>

        <div className="button-container">
          <button className="order-button">Замовлення</button>
        </div>

        <div className="bottom-section">
          <span className="stock-status">Немає в <br></br>наявності</span>
          <span className="product-code">КОД: <br></br>000086212</span>
        </div>
      </div>
    </div>
  )
}

export default App
