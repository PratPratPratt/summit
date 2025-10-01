'use client';

import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const councils = [
  { name: 'Presidential Committee', logo: 'Presidential.png' },
  { name: 'Academic Council', logo: 'academic.png' },
  { name: 'Sports Council', logo: 'Sports.png' },
  { name: 'Arts and Culture Council', logo: 'Arts.png' },
  { name: 'Sustainability Council', logo: 'Sustainability.png' },
  { name: 'Artificial Intelligence Committe', logo: 'AI.png' },
  { name: 'Arts Council', logo: 'arts-council.png' },
  { name: 'Dubai Scholars Medical Society', logo: 'Medical Society.png' },
  { name: 'Community Service Committee', logo: 'community.png' },
  { name: 'STEM Committe', logo: 'STEM.png' },
  { name: 'TEDx Organising Committee', logo: 'TEDx.png' },
  { name: 'Dubai Scholars GirlUp Club', logo: 'Girl Up.png' },
  { name: 'Events and Outreach Committee', logo: 'Events.png' },
  { name: 'Sixth Form Bulletin Editorial Committee', logo: 'bulletin.png' },
  { name: 'Wellbeing Committee', logo: 'wellbeing.png' },
  { name: 'Yusai\'d Committee', logo: 'yusai\'d.png' },
  { name: 'Media and Communications Committee', logo: 'Media.png' },
];

export default function CouncilCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === councils.length - 1 ? 0 : prevIndex + 1
      );
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex(currentIndex === 0 ? councils.length - 1 : currentIndex - 1);
  };

  const goToNext = () => {
    setCurrentIndex(currentIndex === councils.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <section id="councils" className="py-20 bg-gradient-to-br from-summit-blue/5 to-summit-blue/10">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-summit-blue mb-6">
            Our Councils
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-summit-royal via-summit-blue to-summit-royal mx-auto mb-8"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the diverse councils that drive our school's excellence across every domain
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="carousel w-full rounded-2xl shadow-2xl bg-summit-white overflow-hidden flex items-center justify-center" style={{ minHeight: '350px' }}>
            <div 
              className="flex transition-transform duration-500 ease-in-out w-full h-full"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {councils.map((council, index) => (
                <div 
                  key={index} 
                  className="carousel-item w-full flex-shrink-0 flex items-center justify-center h-[350px]"
                >
                  <div className="flex flex-col items-center justify-center h-full w-full">
                    <img
                      src={`/logos/${council.logo}`}
                      alt={`${council.name} Logo`}
                      className="w-32 h-32 object-contain rounded-full mb-6 shadow-lg bg-white"
                    />
                    <h3 className="text-3xl font-bold text-summit-blue mb-4">
                      {council.name}
                    </h3>
                    
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={goToPrevious}
            className="btn btn-circle bg-summit-white border-summit-royal text-summit-royal hover:bg-summit-royal hover:text-summit-white absolute left-4 top-1/2 transform -translate-y-1/2 shadow-lg"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={goToNext}
            className="btn btn-circle bg-summit-white border-summit-royal text-summit-royal hover:bg-summit-royal hover:text-summit-white absolute right-4 top-1/2 transform -translate-y-1/2 shadow-lg"
          >
            <ChevronRight size={20} />
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {councils.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-gradient-to-r from-summit-royal to-summit-blue scale-125'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}