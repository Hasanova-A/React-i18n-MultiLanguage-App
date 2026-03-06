import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './layout/Header'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import Footer from './layout/Footer'

const App = () => {
  return (
    <>
    <BrowserRouter>
    <Header />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/product/:slug' element={<ProductDetail />} />
    </Routes>
    <Footer />
    </BrowserRouter>
    </>
  )
}

export default App