import React, { useEffect, useState } from 'react';
import HeroSlider from '../components/HeroSlider';
import ProductCard from '../components/ProductCard';
import { products, collections } from '../mockData';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TruckIcon, ShieldCheck, RotateCcw, CreditCard } from 'lucide-react';

const Home = () => {
  const featuredProducts = products.slice(0, 8);
  const newArrivals = products.slice(8, 12);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div>
      {/* Hero Slider */}
      <HeroSlider />
      
      {/* Collections Video Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className={`text-center mb-12 transition-all duration-1000 transform ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="inline-flex items-center space-x-2 mb-4">
              <Sparkles className="w-6 h-6 text-red-800" />
              <span className="text-red-800 font-semibold uppercase tracking-wider text-sm">Explore</span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-4 gradient-text">Our Collections</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Experience the pinnacle of Indian craftsmanship with our luxurious collection</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {collections.map((collection, index) => (
              <Link
                key={collection.id}
                to={collection.link}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover group-hover:scale-125 group-hover:rotate-3 transition-all duration-700"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-6 transition-all duration-500">
                  <div className="w-full transform transition-all duration-500 group-hover:translate-y-0 translate-y-2">
                    <h3 className="text-white font-bold text-lg mb-2">{collection.name}</h3>
                    <div className="flex items-center text-white text-sm opacity-0 group-hover:opacity-100 transition-all duration-500">
                      <span>Explore Now</span>
                      <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </div>
                </div>
                {/* Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fadeInUp">
            <div className="inline-flex items-center space-x-2 mb-4">
              <Sparkles className="w-6 h-6 text-red-800 animate-pulse" />
              <span className="text-red-800 font-semibold uppercase tracking-wider text-sm">Bestsellers</span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Shop Our Bestsellers</h2>
            <p className="text-gray-600 text-lg">Discover Pothys' most-loved outfits</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {featuredProducts.map((product, index) => (
              <div 
                key={product.id}
                className="animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link
              to="/collections"
              className="inline-flex items-center space-x-3 bg-gradient-to-r from-red-800 to-red-900 text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group relative overflow-hidden"
            >
              <span className="relative z-10">View All Products</span>
              <ArrowRight className="w-6 h-6 relative z-10 transform group-hover:translate-x-2 transition-transform duration-300" />
              <span className="absolute inset-0 bg-gradient-to-r from-red-900 to-red-800 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Promotional Banner */}
      <section className="py-20 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-red-400 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-400 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInUp">
              <div className="inline-flex items-center space-x-2 mb-4">
                <Sparkles className="w-6 h-6 text-red-800" />
                <span className="text-red-800 font-semibold uppercase tracking-wider text-sm">Premium Collection</span>
              </div>
              <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Experience <span className="gradient-text">Tradition</span>
              </h2>
              <p className="text-xl text-gray-700 mb-8 leading-relaxed">
                Soft fabrics, sophisticated weaves, and subtle elegance all coming together to create timeless masterpieces that catch every gaze.
              </p>
              <Link
                to="/collections/pure-silk"
                className="inline-flex items-center space-x-3 bg-gradient-to-r from-red-800 to-red-900 text-white px-8 py-4 rounded-full font-bold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group"
              >
                <span>Explore Pure Silk</span>
                <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform duration-300" />
              </Link>
            </div>
            <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-transform duration-500 animate-fadeInUp" style={{ animationDelay: '200ms' }}>
              <img
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=800"
                alt="Traditional Silk Saree"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>
      
      {/* New Arrivals */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fadeInUp">
            <div className="inline-flex items-center space-x-2 mb-4">
              <div className="px-3 py-1 bg-red-600 text-white text-xs font-bold rounded-full animate-pulse">NEW</div>
              <span className="text-red-800 font-semibold uppercase tracking-wider text-sm">Just Arrived</span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">New Arrivals</h2>
            <p className="text-gray-600 text-lg">New Weave, New Vibe! Step into the experience</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {newArrivals.map((product, index) => (
              <div 
                key={product.id}
                className="animate-fadeInUp"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Trust Badges */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: '100% Authentic', desc: 'Genuine Products', delay: 0 },
              { icon: TruckIcon, title: 'Free Shipping', desc: 'On orders above ₹2000', delay: 100 },
              { icon: RotateCcw, title: 'Easy Returns', desc: '100% Return Guarantee', delay: 200 },
              { icon: CreditCard, title: 'Secure Payment', desc: 'Safe & Encrypted', delay: 300 }
            ].map((item, index) => (
              <div 
                key={index}
                className="text-center group hover:transform hover:scale-105 transition-all duration-500 animate-fadeInUp"
                style={{ animationDelay: `${item.delay}ms` }}
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-red-100 to-orange-100 rounded-2xl flex items-center justify-center group-hover:shadow-xl transition-all duration-300 transform group-hover:rotate-6">
                  <item.icon className="w-10 h-10 text-red-800" />
                </div>
                <h3 className="font-bold text-lg mb-2 text-gray-900">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
