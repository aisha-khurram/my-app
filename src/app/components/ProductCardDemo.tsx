"use client"

import React from 'react'
import ProductCard from './ProductCard'

// Sample product data
const sampleProducts = [
  {
    id: '1',
    name: 'Diamond Solitaire Ring',
    basePrice: 1299,
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop&crop=center',
    category: 'Rings',
    variants: [
      { id: '1-14k', name: '14K White Gold', price: 1299, inStock: true },
      { id: '1-18k', name: '18K White Gold', price: 1599, inStock: true },
      { id: '1-plat', name: 'Platinum', price: 1899, inStock: false }
    ],
    isAvailable: true
  },
  {
    id: '2',
    name: 'Pearl Drop Necklace',
    basePrice: 899,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&h=600&fit=crop&crop=center',
    category: 'Necklaces',
    variants: [
      { id: '2-16', name: '16 inch', price: 899, inStock: true },
      { id: '2-18', name: '18 inch', price: 899, inStock: true },
      { id: '2-20', name: '20 inch', price: 899, inStock: false }
    ],
    isAvailable: true
  },
  {
    id: '3',
    name: 'Sapphire Stud Earrings',
    basePrice: 599,
    image: 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&h=600&fit=crop&crop=center',
    category: 'Earrings',
    variants: [
      { id: '3-1ct', name: '1 Carat', price: 599, inStock: true },
      { id: '3-2ct', name: '2 Carat', price: 1199, inStock: true },
      { id: '3-3ct', name: '3 Carat', price: 1799, inStock: true }
    ],
    isAvailable: true
  },
  {
    id: '4',
    name: 'Gold Bangle Bracelet',
    basePrice: 799,
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&h=600&fit=crop&crop=center',
    category: 'Bracelets',
    variants: [
      { id: '4-s', name: 'Small (6.5")', price: 799, inStock: false },
      { id: '4-m', name: 'Medium (7")', price: 799, inStock: true },
      { id: '4-l', name: 'Large (7.5")', price: 799, inStock: true }
    ],
    isAvailable: true
  },
  {
    id: '5',
    name: 'Emerald Tennis Bracelet',
    basePrice: 2499,
    image: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce3b9?w=600&h=600&fit=crop&crop=center',
    category: 'Bracelets',
    variants: [
      { id: '5-3ct', name: '3 Carat Total', price: 2499, inStock: false },
      { id: '5-5ct', name: '5 Carat Total', price: 3999, inStock: false },
      { id: '5-7ct', name: '7 Carat Total', price: 5499, inStock: false }
    ],
    isAvailable: false
  }
]

export default function ProductCardDemo() {
  const handleAddToCart = async (productId: string, variantId: string, quantity: number) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    console.log('Added to cart:', {
      productId,
      variantId,
      quantity
    })
    
    // In a real app, you would call your cart API here
    alert(`Added ${quantity}x ${sampleProducts.find(p => p.id === productId)?.name} to cart!`)
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Our Jewelry Collection
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover timeless elegance with our handcrafted pieces. Each item is carefully selected for quality and style.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {sampleProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={handleAddToCart}
            />
          ))}
        </div>

        {/* Features Section */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Quality Guaranteed</h3>
            <p className="text-gray-600">All our jewelry comes with a lifetime warranty and authenticity guarantee.</p>
          </div>
          
          <div className="text-center">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Free Shipping</h3>
            <p className="text-gray-600">Complimentary shipping on all orders with secure packaging and tracking.</p>
          </div>
          
          <div className="text-center">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Personalized Service</h3>
            <p className="text-gray-600">Our jewelry experts are here to help you find the perfect piece.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
