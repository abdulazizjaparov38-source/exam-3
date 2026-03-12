import React, { useState, useEffect } from 'react';
import './DealCards.css';

const DealCards = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=8')
      .then(res => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then(data => setProducts(data.products || []))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="deals-status">Loading deals...</p>;
  if (error) return <p className="deals-status error">Error: {error}</p>;

  return (
    <div className="deals-container">
      <div className="deals-header">
        <h2>TODAY'S DEALS OF THE DAY</h2>
 
      </div>

      <div className="cards-grid">
        {products.map((item) => (
          <div key={item.id} className="deal-card">
            <div className="image-wrapperr">
              <span className="badge-new">New</span>
              <img src={item.thumbnail} alt={item.title} className="product-img" />
            </div>
            
            <div className="card-info">
              <p className={`flash-deal blue`}>
                Flash Deal Ends in {item.stock}h !
              </p>
              <div className={`progress-bar blue`}>
                <div className="progress-fill"></div>
              </div>
              <h3 className="product-title">{item.title}</h3>
              <button className="buy-now-btn">
                BUY NOW - <span>₹{item.price}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DealCards;