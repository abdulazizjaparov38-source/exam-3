import React from 'react'
import ImageSlider from '../components/carousel/ImageSlider'
import InfoBanner from '../components/banner/InfoBanner'
import DealCards from '../components/cards/DealCards'
import BrandShowcase from '../components/brands/BrandShowcase'

const Home = () => {
  return (
    <div>
      <ImageSlider />
      <InfoBanner />
      <DealCards />
      <BrandShowcase />
    </div>
  )
}

export default Home