import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const CartSidebar = () => {
  const { cart, removeFromCart, updateQuantity, getCartTotal, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 z-50 transition-opacity duration-300 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      
      {/* Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl transform transition-all duration-500 animate-slideInRight">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b bg-gradient-to-r from-red-50 to-orange-50">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-800 rounded-lg">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Your Cart</h2>
                <p className="text-sm text-gray-600">{cart.length} items</p>
              </div>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-2 hover:bg-red-100 rounded-full transition-all duration-300 transform hover:scale-110 hover:rotate-90"
              aria-label="Close cart"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
            {cart.length === 0 ? (
              <div className="text-center py-16 animate-fadeIn">
                <div className="w-24 h-24 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-12 h-12 text-red-800" />
                </div>
                <p className="text-gray-500 text-lg mb-4 font-semibold">Your cart is empty</p>
                <p className="text-gray-400 text-sm mb-6">Add some beautiful sarees to get started!</p>
                <Link
                  to="/"
                  onClick={() => setIsCartOpen(false)}
                  className="inline-block bg-gradient-to-r from-red-800 to-red-900 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                >
                  Start Shopping
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item, index) => (
                  <div 
                    key={item.id} 
                    className="flex space-x-4 bg-white rounded-lg p-4 shadow-md hover:shadow-xl transition-all duration-300 animate-fadeInUp"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="relative group">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg transform group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 rounded-lg transition-colors duration-300"></div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-sm font-medium text-gray-800 line-clamp-2 mb-2">
                        {item.name}
                      </h3>
                      <p className="text-red-800 font-bold text-lg mb-3">
                        ₹ {(item.price * item.quantity).toLocaleString('en-IN')}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 hover:bg-red-50 transition-colors duration-200 group"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-4 h-4 text-gray-600 group-hover:text-red-800" />
                          </button>
                          <span className="px-4 py-2 text-sm font-bold bg-gray-50 min-w-[3rem] text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-red-50 transition-colors duration-200 group"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-4 h-4 text-gray-600 group-hover:text-red-800" />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 hover:bg-red-50 text-red-600 rounded-lg transition-all duration-300 transform hover:scale-110"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Footer */}
          {cart.length > 0 && (
            <div className="border-t p-6 space-y-4 bg-white shadow-2xl">
              <div className="flex justify-between items-center text-sm text-gray-600 pb-2 border-b border-dashed">
                <span>Subtotal</span>
                <span className="font-semibold">₹ {getCartTotal().toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between items-center text-sm text-gray-600 pb-2 border-b border-dashed">
                <span>Shipping</span>
                <span className="font-semibold text-green-600">FREE</span>
              </div>
              <div className="flex justify-between text-xl font-bold pt-2">
                <span>Total:</span>
                <span className="text-red-800 gradient-text text-2xl">
                  ₹ {getCartTotal().toLocaleString('en-IN')}
                </span>
              </div>
              
              <Link
                to="/checkout"
                onClick={() => setIsCartOpen(false)}
                className="block w-full bg-gradient-to-r from-red-800 to-red-900 text-white py-4 rounded-xl text-center font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 relative overflow-hidden group"
              >
                <span className="relative z-10">Proceed to Checkout</span>
                <span className="absolute inset-0 bg-gradient-to-r from-red-900 to-red-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </Link>
              
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-full text-gray-600 py-3 text-center font-semibold hover:text-red-800 transition-colors duration-300"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default CartSidebar;
