import React from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <>
      <Header />
      <div className='text-white'>
        <Routes>
          <Route path='/' element={<Home />} />   {/* Default route */}
          <Route path='/home' element={<Home />} />
          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />
          <Route path='/product' element={<Product />} />
        </Routes>
      </div>
      <Footer />
    </>
  )
}

export default App