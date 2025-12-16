import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { heroSlides } from '../mockData';
import { Link } from 'react-router-dom';

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const nextSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
      setTimeout(() => setIsAnimating(false), 1000);
    }
  };

  const prevSlide = () => {
    if (!isAnimating) {
      setIsAnimating(true);
      setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
      setTimeout(() => setIsAnimating(false), 1000);
    }
  };

  return (
    <div className="relative h-[500px] md:h-[650px] overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 transform ${
            index === currentSlide 
              ? 'opacity-100 scale-100 z-10' 
              : 'opacity-0 scale-105 z-0'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent">
            <div className="container mx-auto px-4 h-full flex items-center">
              <div className={`max-w-2xl text-white transition-all duration-1000 transform ${
                index === currentSlide 
                  ? 'translate-x-0 opacity-100' 
                  : '-translate-x-20 opacity-0'
              }`}>
                <div className="overflow-hidden mb-4">
                  <h2 className={`text-5xl md:text-7xl font-bold mb-2 leading-tight transition-transform duration-1000 ${
                    index === currentSlide ? 'translate-y-0' : 'translate-y-full'
                  }`} style={{ transitionDelay: '200ms' }}>
                    {slide.title.split(' ')[0]}
                  </h2>
                </div>
                <div className="overflow-hidden mb-6">
                  <h3 className={`text-4xl md:text-6xl font-bold mb-6 leading-tight text-amber-400 transition-transform duration-1000 ${
                    index === currentSlide ? 'translate-y-0' : 'translate-y-full'
                  }`} style={{ transitionDelay: '400ms' }}>
                    {slide.title.split(' ').slice(1).join(' ')}
                  </h3>
                </div>
                <div className="overflow-hidden mb-8">
                  <p className={`text-xl md:text-2xl font-light transition-transform duration-1000 ${
                    index === currentSlide ? 'translate-y-0' : 'translate-y-full'
                  }`} style={{ transitionDelay: '600ms' }}>
                    {slide.subtitle}
                  </p>
                </div>
                <div className="overflow-hidden">
                  <Link
                    to={slide.link}
                    className={`inline-block bg-white text-red-800 px-10 py-4 rounded-md font-bold text-lg hover:bg-red-800 hover:text-white transition-all duration-300 transform hover:scale-105 hover:shadow-2xl relative overflow-hidden group ${
                      index === currentSlide ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                    }`}
                    style={{ transitionDelay: '800ms' }}
                  >
                    <span className="relative z-10">SHOP NOW</span>
                    <span className="absolute inset-0 bg-gradient-to-r from-red-800 to-red-900 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        disabled={isAnimating}
        className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-4 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed z-20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 text-gray-800" />
      </button>
      <button
        onClick={nextSlide}
        disabled={isAnimating}
        className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-4 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed z-20"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 text-gray-800" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              if (!isAnimating) {
                setIsAnimating(true);
                setCurrentSlide(index);
                setTimeout(() => setIsAnimating(false), 1000);
              }
            }}
            className={`rounded-full transition-all duration-500 ${
              index === currentSlide 
                ? 'bg-white w-12 h-3 shadow-lg' 
                : 'bg-white/50 w-3 h-3 hover:bg-white/75'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
