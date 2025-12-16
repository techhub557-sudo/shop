import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Share2, Truck, Shield, RefreshCw } from 'lucide-react';
import { products } from '../mockData';
import { useCart } from '../context/CartContext';
import { toast } from '../hooks/use-toast';
import ProductCard from '../components/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useCart();
  const [selectedImage, setSelectedImage] = useState(0);
  
  const relatedProducts = products.filter(
    (p) => p.category === product?.category && p.id !== product?.id
  ).slice(0, 4);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Product not found</h2>
        <Link to="/" className="text-red-800 font-semibold hover:underline">
          Return to homepage
        </Link>
      </div>
    );
  }

  // Mock multiple images
  const images = [product.image, product.image, product.image];

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: 'Added to cart',
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="text-sm text-gray-600 mb-6">
          <Link to="/" className="hover:text-red-800">Home</Link>
          <span className="mx-2">/</span>
          <Link to={`/category/${product.category}`} className="hover:text-red-800">
            {product.category}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{product.name.substring(0, 30)}...</span>
        </div>

        {/* Product Details */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-12">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Images */}
            <div>
              <div className="aspect-[3/4] mb-4 rounded-lg overflow-hidden">
                <img
                  src={images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-red-800' : 'border-transparent'
                    }`}
                  >
                    <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Details */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-xl ${
                        i < Math.floor(product.rating) ? 'text-yellow-500' : 'text-gray-300'
                      }`}
                    >
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-gray-600">({product.reviews} reviews)</span>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-red-800">
                  ₹ {product.price.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="prose prose-sm text-gray-600 mb-6">
                <p>
                  This exquisite piece showcases traditional Indian craftsmanship at its finest. 
                  Made with premium quality materials and intricate detailing, this saree is perfect 
                  for weddings, festivals, and special occasions.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="w-full bg-red-800 text-white py-3 rounded-md font-semibold hover:bg-red-900 transition-colors flex items-center justify-center space-x-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  <span>Add to Cart</span>
                </button>
                
                <div className="grid grid-cols-2 gap-4">
                  <button className="border border-gray-300 py-3 rounded-md font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                    <Heart className="w-5 h-5" />
                    <span>Wishlist</span>
                  </button>
                  <button className="border border-gray-300 py-3 rounded-md font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2">
                    <Share2 className="w-5 h-5" />
                    <span>Share</span>
                  </button>
                </div>
              </div>

              {/* Features */}
              <div className="border-t pt-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <Truck className="w-6 h-6 text-red-800 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Free Shipping</h3>
                    <p className="text-sm text-gray-600">On orders above ₹2000</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <RefreshCw className="w-6 h-6 text-red-800 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Easy Returns</h3>
                    <p className="text-sm text-gray-600">100% return guarantee within 7 days</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="w-6 h-6 text-red-800 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold mb-1">Authentic Products</h3>
                    <p className="text-sm text-gray-600">100% genuine and quality assured</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
