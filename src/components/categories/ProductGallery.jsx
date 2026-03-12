import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ProductGallery.css';
import { IoIosArrowBack } from "react-icons/io";
import { TfiLayoutGrid2, TfiList } from "react-icons/tfi";



const ProductGallery = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Network response was not ok');
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data.products || []);
      })
      .catch((err) => {
        console.error(err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="product-status">Loading products...</p>;
  }

  if (error) {
    return <p className="product-status error">Error: {error}</p>;
  }

  return (
    <div className="product-container">
      <div className="product-header">
        <div className="header-left">
          <Link to="/">
            <button className="back-btn">
              <IoIosArrowBack size={20} />
            </button>
          </Link>
          <h2>Product Gallery</h2>
        </div>

        <div className="header-right">
          <div className="view-icons">
            <TfiLayoutGrid2 className="view-icon active" />
            <TfiList className="view-icon" />
            <span className="items-count">
              Showing 1 - {products.length} of {products.length} items
            </span>
          </div>
        </div>
      </div>

      <div className="product-grid">
        {products.map((item) => (
          <div key={item.id} className="product-card">
            <div className="image-wrapper">
              <img src={item.thumbnail} alt={item.title} />
            </div>
            <p className="product-name">{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductGallery;