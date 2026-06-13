import React, { useEffect, useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import Canvas3D from '../Canvas3D';

const Hero = () => {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = "The Lighthouse Journey";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullText.length) {
        setDisplayedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center relative pt-20 px-4 overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 -z-10">
        <Canvas3D />
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto text-center z-10 relative">
        {/* Animated title */}
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          <span className="block mb-4">Selamat Datang di</span>
          <span className="gradient-text text-5xl md:text-7xl font-bold inline-block">
            {displayedText}
            {displayedText !== fullText && <span className="animate-pulse">|</span>}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
          Perjalanan menuju cahaya kesuksesan dalam pengembangan teknologi
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => document.querySelector('#about').scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 bg-gradient-to-r from-teal-500 to-ocean-600 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-teal-500/50 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2"
          >
            Mulai Perjalanan
            <FiArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 border-2 border-teal-500 text-teal-300 font-semibold rounded-lg hover:bg-teal-500/10 transition-all duration-300 flex items-center justify-center gap-2"
          >
            Hubungi Saya
            <FiArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;