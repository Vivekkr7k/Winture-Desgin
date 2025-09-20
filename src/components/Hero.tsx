import React from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';

const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop"
          alt="Luxury Interior Design"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl px-6">
        <div className="flex items-center justify-center mb-6">
          <Sparkles className="w-8 h-8 text-yellow-400 mr-3" />
          <span className="text-lg font-light tracking-wider uppercase">WintureDesigns</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
          Transform Your Space with 
          <span className="text-yellow-400 block">Timeless Interior Design</span>
        </h1>
        
        <p className="text-xl md:text-2xl font-light mb-8 opacity-90 max-w-2xl mx-auto leading-relaxed">
          WintureDesigns creates bespoke interiors that reflect your lifestyle and taste, 
          bringing luxury and comfort to every corner of your home.
        </p>
        
        <div className="space-y-4 md:space-y-0 md:space-x-6 md:flex md:items-center md:justify-center">
          <button
            onClick={scrollToContact}
            className="group bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl inline-flex items-center"
          >
            Book a Free Consultation
            <ArrowDown className="ml-2 w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
          
          <button
            onClick={scrollToAbout}
            className="border-2 border-white hover:bg-white hover:text-black text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 inline-block"
          >
            Learn More
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <ArrowDown className="w-6 h-6" />
      </div>
    </div>
  );
};

export default Hero;