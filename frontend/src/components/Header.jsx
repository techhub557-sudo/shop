import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingCart, Heart, User, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { categories } from '../mockData';

const Header = () => {
  const { getCartItemsCount, setIsCartOpen } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`bg-white shadow-md sticky top-0 z-50 transition-all duration-300 ${
      isScrolled ? 'py-2' : 'py-0'
    }`}>
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-red-800 via-red-900 to-red-800 text-white text-center py-2 px-4 text-sm overflow-hidden relative">
        <div className="animate-shimmer absolute inset-0 opacity-20"></div>
        <p className="relative z-10">Order with Confidence. 100% Easy Returns Guaranteed for All Domestic Orders</p>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-br from-red-800 to-red-900 text-white px-4 py-2 rounded border-2 border-red-900 transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
              <span className="text-2xl font-bold tracking-wider">POTHYS</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="text-gray-700 hover:text-red-800 font-medium transition-all duration-300 relative group"
              >
                {category.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-red-800 transition-all duration-300 group-hover:w-full"></span>
              </Link>
            ))}
            <Link to="/new-arrivals" className="text-red-800 font-semibold relative group">
              New Arrivals
              <span className="absolute -top-1 -right-3 bg-red-600 text-white text-xs px-1.5 py-0.5 rounded-full animate-pulse">New</span>
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="p-2 hover:bg-red-50 rounded-full transition-all duration-300 transform hover:scale-110"
              aria-label="Search"
            >
              <Search className="w-5 h-5 text-gray-700" />
            </button>
            
            <Link
              to="/wishlist"
              className="p-2 hover:bg-red-50 rounded-full transition-all duration-300 transform hover:scale-110 hidden md:block relative group"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5 text-gray-700 group-hover:text-red-600 transition-colors duration-300" />
            </Link>
            
            <button
              onClick={() => setIsCartOpen(true)}
              className="p-2 hover:bg-red-50 rounded-full transition-all duration-300 transform hover:scale-110 relative"
              aria-label="Cart"
            >
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              {getCartItemsCount() > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse-glow font-semibold">
                  {getCartItemsCount()}
                </span>
              )}
            </button>
            
            <Link
              to="/admin"
              className="p-2 hover:bg-red-50 rounded-full transition-all duration-300 transform hover:scale-110 hidden md:block"
              aria-label="Account"
            >
              <User className="w-5 h-5 text-gray-700" />
            </Link>
            
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 lg:hidden transition-transform duration-300"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-gray-700" />
              ) : (
                <Menu className="w-6 h-6 text-gray-700" />
              )}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        {isSearchOpen && (
          <div className="pb-4 animate-fadeInUp">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for sarees, collections..."
                className="w-full px-4 py-3 pl-10 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-800 focus:border-transparent transition-all duration-300"
                autoFocus
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </div>
        )}
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 animate-fadeIn">
          <nav className="container mx-auto px-4 py-4 flex flex-col space-y-3">
            {categories.map((category, index) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="text-gray-700 hover:text-red-800 font-medium py-2 transition-all duration-300 hover:pl-2 animate-fadeInUp"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {category.name}
              </Link>
            ))}
            <Link
              to="/new-arrivals"
              className="text-red-800 font-semibold py-2 animate-fadeInUp"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              New Arrivals
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
