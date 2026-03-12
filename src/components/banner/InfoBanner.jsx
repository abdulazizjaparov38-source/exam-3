import React from "react";
import "./InfoBanner.css";
import { FaBox, FaTrophy, FaCreditCard, FaHeadphones } from "react-icons/fa";

const InfoBanner = () => {
  return (
    <div className="banner">

      <div className="banner_card">
        <FaBox className="banner_icon" />
        <div>
          <h3>FASTED DELIVERY</h3>
          <p>Delivery in 24/H</p>
        </div>
      </div>

      <div className="banner_card">
        <FaTrophy className="banner_icon" />
        <div>
          <h3>24 HOURS RETURN</h3>
          <p>100% money-back guarantee</p>
        </div>
      </div>

      <div className="banner_card">
        <FaCreditCard className="banner_icon" />
        <div>
          <h3>SECURE PAYMENT</h3>
          <p>Your money is safe</p>
        </div>
      </div>

      <div className="banner_card">
        <FaHeadphones className="banner_icon" />
        <div>
          <h3>SUPPORT 24/7</h3>
          <p>Live contact/message</p>
        </div>
      </div>

    </div>
  );
};

export default InfoBanner;