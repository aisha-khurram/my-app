"use client"

import React, { useState, useEffect } from 'react'

export default function ProductCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  // Sample jewelry product images - replace with your actual images
  const products = [
    {
      id: 1,
      name: "Diamond Ring Collection",
      price: "$1,299",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=400&fit=crop&crop=center",
      category: "Rings"
    },
    {
      id: 2,
      name: "Pearl Necklace Set",
      price: "$899",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=400&fit=crop&crop=center",
      category: "Necklaces"
    },
    {
      id: 3,
      name: "Sapphire Earrings",
      price: "$599",
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=400&fit=crop&crop=center",
      category: "Earrings"
    },
    {
      id: 4,
      name: "Gold Bracelet",
      price: "$799",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=400&fit=crop&crop=center",
      category: "Bracelets"
    }
  ]

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === products.length - 1 ? 0 : prev + 1))
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? products.length - 1 : prev - 1))
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  // Auto-advance slides every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide()
    }, 5000)

    return () => clearInterval(timer)
  }, [currentSlide])

  return (
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Featured Collections
        </h2>
        <p className="text-gray-600 text-lg">
          Discover our most elegant pieces
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl shadow-2xl">
        {/* Carousel Container */}
        <div 
          className="flex transition-transform duration-500 ease-in-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {products.map((product) => (
            <div key={product.id} className="w-full flex-shrink-0">
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                />
                {/* Product Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                  <div className="text-white">
                    <span className="inline-block bg-amber-500 text-white text-xs px-3 py-1 rounded-full mb-2">
                      {product.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2">{product.name}</h3>
                    <p className="text-2xl font-semibold text-amber-400">{product.price}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
          aria-label="Previous slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
          aria-label="Next slide"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        {/* Dots Indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
          {products.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide 
                  ? 'bg-amber-400 scale-125' 
                  : 'bg-white/60 hover:bg-white/80'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Product Grid Below Carousel */}
      <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {products.map((product, index) => (
          <button
            key={product.id}
            onClick={() => goToSlide(index)}
            className={`group relative overflow-hidden rounded-lg transition-all duration-300 hover:scale-105 ${
              index === currentSlide ? 'ring-2 ring-amber-400' : ''
            }`}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-20 sm:h-24 object-cover group-hover:brightness-110 transition-all duration-300"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-300" />
            <div className="absolute bottom-2 left-2 right-2">
              <p className="text-white text-xs font-medium truncate">{product.name}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
