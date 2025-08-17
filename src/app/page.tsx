import React from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import ProductCarousel from './components/ProductCarousel'
import ProductCardDemo from './components/ProductCardDemo'

export default function Page() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <ProductCarousel />
        <ProductCardDemo />
      </main>
      <Footer />
    </div>
  )
}
