import React from 'react';
import './Footer.css';
import { Link } from 'lucide-react';

const SiteFooter = () => {
  const categories = [
    "Computer & Laptop", "SmartPhone", "Headphone", 
    "Accessories", "Camera & Photo", "TV & Homes"
  ];

  const prodaktlar = [
    "Shop Product", "Shoping Cart", "Wishlist", 
    "Compare", "Track Order", "Customer Help", "About Us"
  ];

  const tags = [
    "Game", "iPhone", "TV", "Asus Laptops", "Macbook", 
    "SSD", "Graphics Card", "Power Bank", "Smart TV", 
    "Speaker", "Tablet", "Microwave", "Samsung"
  ];

  return (
    <footer className="site-footer">
      <div className="site-footer-content">
        
        <div className="footer-section contact-info">
          <div className="footer-logo">
            <div className="logo-icon">
              <div className="logo-inner-circle"></div>
            </div>
            <span className="logo-text">UNITED DEAL</span>
          </div>
          <div className="contact-details">
            <p className="label">Customer Supports:</p>
            <p className="phone">(629) 555-0129</p>
            <p className="address">
              4517 Washington Ave.<br />
              Manchester, Kentucky 39495
            </p>
            <p className="email">info@kinbo.com</p>
          </div>
        </div>

        <div className="footer-section">
          <h3 className="section-title">Top Picks</h3>
          <ul className="footer-links">
            {categories.map((item) => (
              <li >
                {<span className="active-line"></span>}
                <a href="/">{item}</a>
              </li>
            ))}
            <li>
              <a href="/" className="browse-all">Browse All Product <span>→</span></a>
            </li>
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="section-title">Quick Links</h3>
          <ul className="footer-links">
            {prodaktlar.map((link) => (
              <li key={link}><a href="#">{link}</a></li>
            ))}
          </ul>
        </div>

        <div className="footer-section">
          <h3 className="section-title">Download App</h3>
    
        </div>

        <div className="footer-section tags-section">
          <div className="tags-container">
            {tags.map((tag) => (
              <span>
                {tag}
              </span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default SiteFooter;