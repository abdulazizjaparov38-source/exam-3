import React, { useState, useEffect } from "react";
import "./BrandShowcase.css";

const BrandShowcase = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => {
        if (!res.ok) throw new Error('Network error');
        return res.json();
      })
      .then(data => {
        const unique = [...new Set((data.products || []).map(p => p.brand))];
        setBrands(unique);
      })
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="brands-status">Loading brands...</p>;
  if (error) return <p className="brands-status error">Error: {error}</p>;

  return (
    <div className="brands">

      <h2 className="brands_title">SHOP BY BRANDS</h2>

      <div className="brands_container">
        {brands.map((brand, idx) => (
          <div className="brand_card" key={idx}>
            <span className="brand-name">{brand}</span>
          </div>
        ))}
      </div>

    </div>
  );
};

export default BrandShowcase;