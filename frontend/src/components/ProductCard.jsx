import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { toast } from '../hooks/use-toast';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(product);
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <Link to={`/product/${product.id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        <div className="relative overflow-hidden aspect-[3/4]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          
          {/* Wishlist Button */}
          <button
            className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-50"
            onClick={(e) => {
              e.preventDefault();
              toast({ title: 'Added to wishlist' });
            }}
            aria-label="Add to wishlist"
          >
            <Heart className="w-5 h-5 text-gray-700" />
          </button>
          
          {/* Quick Add Button */}
          <button
            onClick={handleAddToCart}
            className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-white text-red-800 px-6 py-2 rounded-md font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-red-800 hover:text-white flex items-center space-x-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Add to Cart</span>
          </button>
        </div>
        
        <div className="p-4">
          <h3 className="text-sm text-gray-800 mb-2 line-clamp-2 group-hover:text-red-800 transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-red-800">
              ₹ {product.price.toLocaleString('en-IN')}
            </span>
            {product.reviews > 0 && (
              <div className="flex items-center text-sm text-gray-600">
                <span className="text-yellow-500 mr-1">★</span>
                <span>{product.rating}</span>
                <span className="ml-1">({product.reviews})</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
