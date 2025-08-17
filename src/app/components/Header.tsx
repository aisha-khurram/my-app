"use client"

import React, { useState } from 'react'

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Brand Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">
                <span className="text-amber-600">✨</span>
                <span className="hidden sm:inline">LuxeJewel</span>
                <span className="sm:hidden">LJ</span>
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6 lg:space-x-8">
            <button className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 hover:border-b-2 hover:border-amber-600 transition-colors duration-200">
              Collections
            </button>
            <button className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 hover:border-b-2 hover:border-amber-600 transition-colors duration-200">
              Rings
            </button>
            <button className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 hover:border-b-2 hover:border-amber-600 transition-colors duration-200">
              Necklaces
            </button>
            <button className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 hover:border-b-2 hover:border-amber-600 transition-colors duration-200">
              Earrings
            </button>
            <button className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 hover:border-b-2 hover:border-amber-600 transition-colors duration-200">
              About
            </button>
          </nav>

          {/* Right side actions */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="p-2 text-gray-700 hover:text-amber-600 transition-colors duration-200">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <button className="p-2 text-gray-700 hover:text-amber-600 transition-colors duration-200">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </button>
            <button className="p-2 text-gray-700 hover:text-amber-600 transition-colors duration-200">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m6 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01z" />
              </svg>
            </button>
            
            {/* Mobile menu button */}
            <button 
              className="md:hidden p-2 text-gray-700 hover:text-amber-600 transition-colors duration-200"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <nav className="py-4 space-y-2">
              <button className="block w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 hover:bg-gray-50 transition-colors duration-200">
                Collections
              </button>
              <button className="block w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 hover:bg-gray-50 transition-colors duration-200">
                Rings
              </button>
              <button className="block w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 hover:bg-gray-50 transition-colors duration-200">
                Necklaces
              </button>
              <button className="block w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 hover:bg-gray-50 transition-colors duration-200">
                Earrings
              </button>
              <button className="block w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:text-amber-600 hover:bg-gray-50 transition-colors duration-200">
                About
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
