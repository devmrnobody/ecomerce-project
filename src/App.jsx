import React from 'react'
import Footer from './Components/Shared/Footer';
import Navbar from './Components/Shared/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Product from './pages/Product';
import Contact from './pages/Contact';
import{ BrowserRouter, Routes, Route } from "react-router-dom";
function App() {
  return (
    <BrowserRouter>
        <Navbar/>
        <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/products" element={<Product/>}/>
      <Route path="/contact" element={<Contact/>}/>
      </Routes>
<Footer/>
    </BrowserRouter>
  )
}

export default App
