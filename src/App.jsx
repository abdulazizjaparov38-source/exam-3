import React from 'react'
import NavigationBar from './components/header/Header'

import { Route, Routes } from 'react-router-dom'
import ProductGallery from './components/categories/ProductGallery'
import Home from './home/Home'
import SiteFooter from './components/footer/Footer'


const App = () => {
  return (
    <div>
      <NavigationBar/>
    
      <Routes>
         <Route path='/' element={<Home/>}/>
        <Route path='/products' element={<ProductGallery/>} />
      </Routes>
      <SiteFooter/>
    </div>
  )
}

export default App
