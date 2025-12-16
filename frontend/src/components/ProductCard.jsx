import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { toast } from '../hooks/use-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Link 
      to={`/product/${product.id}`} 
      className="group block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 relative">
        {/* Badge */}
        {product.reviews > 15 && (
          <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10 animate-pulse">
            Popular
          </div>
        )}
        
        <div className="relative overflow-hidden aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover transition-all duration-700 ${
              isHovered ? 'scale-125 rotate-2' : 'scale-100 rotate-0'
            }`}
          />
          <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent transition-opacity duration-500 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`} />
          
          {/* Action Buttons */}
          <div className={`absolute top-3 right-3 flex flex-col space-y-2 transition-all duration-500 transform ${
            isHovered ? 'translate-x-0 opacity-100' : 'translate-x-20 opacity-0'
          }`}>
            <button
              className="p-3 bg-white rounded-full shadow-lg hover:bg-red-50 transition-all duration-300 transform hover:scale-110 hover:rotate-12"
              onClick={(e) => {
                e.preventDefault();
                toast({ title: 'Added to wishlist' });
              }}
              aria-label="Add to wishlist"
            >
              <Heart className="w-5 h-5 text-red-600" />
            </button>
            <button
              className="p-3 bg-white rounded-full shadow-lg hover:bg-red-50 transition-all duration-300 transform hover:scale-110"
              onClick={(e) => e.preventDefault()}
              aria-label="Quick view"
            >
              <Eye className="w-5 h-5 text-gray-700" />
            </button>
          </div>
          
          {/* Quick Add Button */}
          <button
            onClick={handleAddToCart}
            className={`absolute bottom-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-red-800 to-red-900 text-white px-8 py-3 rounded-full font-bold transition-all duration-500 transform hover:scale-105 hover:shadow-2xl flex items-center space-x-2 ${
              isHovered ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
          >
            <ShoppingCart className="w-5 h-5" />
            <span>Add to Cart</span>
          </button>
        </div>
        
        <div className="p-5">
          <h3 className="text-sm text-gray-800 mb-3 line-clamp-2 group-hover:text-red-800 transition-colors duration-300 min-h-[40px]">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-2xl font-bold text-red-800 gradient-text">
                ₹ {product.price.toLocaleString('en-IN')}
              </span>
            </div>
            {product.reviews > 0 && (
              <div className="flex items-center text-sm text-gray-600 bg-amber-50 px-3 py-1 rounded-full">
                <span className="text-amber-500 mr-1 text-lg">★</span>
                <span className="font-semibold">{product.rating}</span>
                <span className="ml-1 text-xs">({product.reviews})</span>
              </div>
            )}
          </div>
        </div>
        
        {/* Shine Effect */}
        <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 transition-transform duration-1000 ${
          isHovered ? 'translate-x-full' : '-translate-x-full'
        }`} style={{ pointerEvents: 'none' }} />
      </div>
    </Link>
  );
};

export default ProductCard;
