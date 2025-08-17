"use client"

import React, { useState } from 'react'

interface ProductVariant {
  id: string
  name: string
  price: number
  inStock: boolean
}

interface ProductCardProps {
  id: string
  name: string
  basePrice: number
  image: string
  category: string
  variants: ProductVariant[]
  isAvailable: boolean
  onAddToCart: (productId: string, variantId: string, quantity: number) => void
}

export default function ProductCard({
  id,
  name,
  basePrice,
  image,
  category,
  variants,
  isAvailable,
  onAddToCart
}: ProductCardProps) {
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(variants[0])
  const [quantity, setQuantity] = useState(1)
  const [isAddingToCart, setIsAddingToCart] = useState(false)

  const handleAddToCart = async () => {
    if (!selectedVariant || !selectedVariant.inStock) return
    
    setIsAddingToCart(true)
    try {
      await onAddToCart(id, selectedVariant.id, quantity)
      // Reset quantity after successful add
      setQuantity(1)
    } catch (error) {
      console.error('Failed to add to cart:', error)
    } finally {
      setIsAddingToCart(false)
    }
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price)
  }

  const isProductInStock = isAvailable && variants.some(v => v.inStock)
  const isSelectedVariantInStock = selectedVariant?.inStock

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Category Badge */}
        <div className="absolute top-3 left-3">
          <span className="inline-block bg-amber-500 text-white text-xs px-2 py-1 rounded-full font-medium">
            {category}
          </span>
        </div>

        {/* Stock Status Badge */}
        {!isProductInStock && (
          <div className="absolute top-3 right-3">
            <span className="inline-block bg-red-500 text-white text-xs px-2 py-1 rounded-full font-medium">
              Out of Stock
            </span>
          </div>
        )}

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <button className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
            Quick View
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 sm:p-5">
        {/* Product Name */}
        <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-amber-600 transition-colors duration-200">
          {name}
        </h3>

        {/* Price */}
        <div className="mb-4">
          {selectedVariant ? (
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-gray-900">
                {formatPrice(selectedVariant.price)}
              </span>
              {selectedVariant.price !== basePrice && (
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(basePrice)}
                </span>
              )}
            </div>
          ) : (
            <span className="text-2xl font-bold text-gray-900">
              {formatPrice(basePrice)}
            </span>
          )}
        </div>

        {/* Variant Selection */}
        {variants.length > 1 && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Option
            </label>
            <select
              value={selectedVariant?.id || ''}
              onChange={(e) => {
                const variant = variants.find(v => v.id === e.target.value)
                if (variant) setSelectedVariant(variant)
              }}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-colors duration-200"
              disabled={!isProductInStock}
            >
              {variants.map((variant) => (
                <option 
                  key={variant.id} 
                  value={variant.id}
                  disabled={!variant.inStock}
                >
                  {variant.name} {!variant.inStock ? '(Out of Stock)' : ''}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Quantity Selector */}
        {isProductInStock && (
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantity
            </label>
            <div className="flex items-center border border-gray-300 rounded-lg w-fit">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors duration-200"
                disabled={quantity <= 1}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <span className="px-3 py-2 text-gray-900 font-medium min-w-[3rem] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>
        )}

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          disabled={!isSelectedVariantInStock || isAddingToCart}
          className={`w-full py-3 px-4 rounded-lg font-medium transition-all duration-200 ${
            isSelectedVariantInStock
              ? 'bg-amber-600 text-white hover:bg-amber-700 active:bg-amber-800 disabled:bg-gray-400 disabled:cursor-not-allowed'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          {isAddingToCart ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Adding...
            </div>
          ) : isSelectedVariantInStock ? (
            <div className="flex items-center justify-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01z" />
              </svg>
              Add to Cart
            </div>
          ) : (
            'Out of Stock'
          )}
        </button>

        {/* Stock Status */}
        {selectedVariant && (
          <div className="mt-3 text-sm">
            {selectedVariant.inStock ? (
              <span className="text-green-600 flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                In Stock
              </span>
            ) : (
              <span className="text-red-600 flex items-center">
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                Out of Stock
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  )
}