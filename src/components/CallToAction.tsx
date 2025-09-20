import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';

const CallToAction = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 bg-gradient-to-r from-gray-900 to-black text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <Sparkles className="w-12 h-12 text-yellow-400" />
          </div>

          {/* Headline */}
          <h2 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
            Let's Design Your 
            <span className="text-yellow-400 block">Dream Space</span>
          </h2>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Ready to transform your space? Book a free consultation today and let's discuss 
            how we can bring your interior design vision to life.
          </p>

          {/* Benefits */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">Free</div>
              <div className="text-gray-300">Initial Consultation</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">24hr</div>
              <div className="text-gray-300">Response Time</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-yellow-400 mb-2">100%</div>
              <div className="text-gray-300">Satisfaction Guarantee</div>
            </div>
          </div>

          {/* CTA Button */}
          <button
            onClick={scrollToContact}
            className="group bg-yellow-400 hover:bg-yellow-500 text-black px-10 py-5 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl inline-flex items-center"
          >
            Schedule a Free Consultation
            <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Additional Info */}
          <p className="text-gray-400 mt-6">
            No obligation • No pressure • Just great design advice
          </p>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;