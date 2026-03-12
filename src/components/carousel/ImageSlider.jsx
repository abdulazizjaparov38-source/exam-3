




import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import { Navigation } from "swiper/modules";
import "./ImageSlider.css";

export default function ImageSlider() {
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=5')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch slides');
        return res.json();
      })
      .then((data) => setSlides(data.products || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="slider-status">Loading slides...</p>;
  if (error) return <p className="slider-status error">Error: {error}</p>;
  return (
    <Swiper navigation={true} modules={[Navigation]} className="mySwiper">
      {slides.map((item) => (
        <SwiperSlide key={item.id}>
          <div className="slide">
            <div className="slide-img">
              <img src={item.thumbnail} alt={item.title} />
            </div>
            <div className="slide-text">
              <p>{item.brand}</p>
              <h1>{item.title}</h1>
              <span>UP to {item.discountPercentage}% OFF</span>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
