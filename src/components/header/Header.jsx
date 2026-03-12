import React, { useState } from 'react';
import { Link } from 'react-router-dom'; 
import './Navigation.css';
import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { IoSearchOutline, IoCartOutline } from "react-icons/io5";
import { AiOutlineUser } from "react-icons/ai";
import { IoIosArrowDown, IoIosArrowForward } from "react-icons/io";

const NavigationBar = () => {
  const [open, setOpen] = useState(false);

  const categories = [
    { name: "Premium Fruits", path: "/fruits" },
    { name: "Home & Kitchen", path: "/home-kitchen" },
    { name: "Fashion", path: "/fashion" },
    { name: "Electronics", path: "/electronics" },
    { name: "Beauty", path: "/beauty" },
    { name: "Home Improvement", path: "/home-improvement" },
    { name: "Sports, Toys & Luggage", path: "/sports" }
  ];

  const category = [
    { name: "Computer & Laptop", path: "/category/laptop" },
    { name: "Computer Accessories", path: "/category/accessories" },
    { name: "SmartPhone", path: "/category/smartphone" },
    { name: "Headphone", path: "/category/headphone" },
    { name: "Mobile Accessories", path: "/category/mobile-acc" },
    { name: "Gaming Console", path: "/category/gaming" },
    { name: "Camera & Photo", path: "/category/camera" },
    { name: "TV & Homes Appliances", path: "/category/tv" },
    { name: "Watchs & Accessories", path: "/category/watches" },
    { name: "GPS & Navigation", path: "/category/gps" },
    { name: "Warable Technology", path: "/category/wearables" }
  ];

  return (
    <nav className="nav-bar">
      <div className="nav-top">
        <div className="logo-container">
          <Link to="/" className="logo-link">
            <button className="menu-btn">
              <HiOutlineMenuAlt2 color="#333" />
            </button>
            <h1 className="logo-title">UNITED DEALS</h1>
          </Link>
          <div className="flash-sale-badge">
            <div className="flash-text">
              <span className="flash-top">FLASH</span>
              <span className="flash-bottom">SALE</span>
            </div>
          </div>
        </div>

        <div className="search-container">
          <IoSearchOutline color="#333" className="search-icon" />
          <input 
            type="text" 
            placeholder="Search essentials, groceries and more..." 
            className="search-input"
          />
        </div>

        <div className="actions-container">
          <Link to="/auth" className="action-link">
            <button className="action-btn">
              <AiOutlineUser color="#333" />
              <span>SIGN UP/SIGN IN</span>
            </button>
          </Link>
          <div className="divider"></div>
          <Link to="/cart" className="action-link">
            <button className="action-btn">
              <IoCartOutline color="#333" />
              <span>Cart</span>
            </button>
          </Link>
        </div>
      </div>

      <div className="nav-links">
        <div 
          className="category-wrapper"
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() =>setOpen(false)}
        >
         <Link to={"/products"}> <button className=" all-categories">
            All Products <IoIosArrowDown />
          </button></Link>
          
          {open && (
            <div className="category-menu">
              {category.map((item, index) => (
                <Link key={index} to={item.path} className="category-item">
                  <span>{item.name}</span>
                  {item.name === "SmartPhone" && <IoIosArrowForward className="arrow-right" />}
                </Link>
              ))}
            </div>
          )}
        </div>
        
        {categories.map((category, index) => (
          <Link key={index} to={category.path} className="category-link">
            <button className="category-pill">
              {category.name} <IoIosArrowDown />
            </button>
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default NavigationBar;