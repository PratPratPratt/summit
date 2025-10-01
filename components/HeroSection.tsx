'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';

// Add your image filenames here (must be in /public/hero-images/)
const heroImages = [
  'image1.jpg',
  'image2.jpg',
  'image3.jpg',
  'image4.jpeg',
  'image5.jpeg',
  'image6.jpg',
  // Add more images as needed
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === heroImages.length - 1 ? 0 : prev + 1));
    }, 2000); // shortened to 2 seconds
    return () => clearInterval(timer);
  }, []);

  const scrollToNext = () => {
    const element = document.getElementById('mission');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero min-h-screen relative overflow-hidden">
      {/* Carousel Images */}
      <div className="absolute inset-0 w-full h-full">
        {heroImages.map((img, idx) => (
          <img
            key={img}
            src={`/hero-images/${img}`}
            alt={`School Community ${idx + 1}`}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${currentIndex === idx ? 'opacity-100' : 'opacity-0'}`}
            style={{ zIndex: 1 }}
          />
        ))}
        {/* Overlay */}
        <div className="absolute inset-0 bg-gray-900/70 z-10"></div>
      </div>

      <div className="hero-content text-center text-summit-white relative z-20">
        <div className="max-w-4xl animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Sixth Form Executive Council
            <span className="block text-3xl md:text-4xl mt-2 text-summit-white/90">
              Leadership Summit 
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-summit-white/90 max-w-2xl mx-auto leading-relaxed">
            Celebrating excellence in student leadership and unveiling the vision for our school's future
          </p>
          <div className="space-y-4">
            <button
              onClick={scrollToNext}
              className="btn btn-lg bg-summit-royal text-summit-white hover:bg-summit-royal/90 border-2 border-summit-royal/40 shadow-lg px-8 py-3 text-lg font-semibold"
            >
              Discover Our Vision
            </button>
            <div className="block">
              <p className="text-summit-white/70 mb-2">1/10/2025</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <button onClick={scrollToNext} className="text-summit-white/70 hover:text-summit-white transition-colors">
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
}