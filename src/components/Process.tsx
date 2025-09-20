import React from 'react';
import { MessageCircle, Lightbulb, Hammer, Star } from 'lucide-react';

const Process = () => {
  const steps = [
    {
      step: 1,
      icon: MessageCircle,
      title: "Consultation",
      description: "We begin with an in-depth consultation to understand your vision, lifestyle, and project requirements."
    },
    {
      step: 2,
      icon: Lightbulb,
      title: "Concept Design",
      description: "Our team creates detailed design concepts, 3D visualizations, and material selections tailored to your style."
    },
    {
      step: 3,
      icon: Hammer,
      title: "Execution",
      description: "We coordinate with trusted contractors and suppliers to bring your design to life with precision and care."
    },
    {
      step: 4,
      icon: Star,
      title: "Final Touches",
      description: "We add the finishing touches, style your space, and ensure every detail meets our high standards."
    }
  ];

  return (
    <section id="process" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our streamlined process ensures a smooth journey from initial consultation 
              to the final reveal of your transformed space.
            </p>
          </div>

          {/* Process Steps */}
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-20 left-0 right-0 h-0.5 bg-gray-200"></div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {steps.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="text-center relative">
                    {/* Step Number & Icon */}
                    <div className="relative mb-6">
                      <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto shadow-lg relative z-10">
                        <IconComponent className="w-10 h-10 text-black" />
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-black text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {step.step}
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-2xl font-serif text-gray-900 mb-4">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Timeline */}
          <div className="mt-20 bg-gray-50 rounded-2xl p-8">
            <h3 className="text-3xl font-serif text-gray-900 text-center mb-8">Project Timeline</h3>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-yellow-400 mb-2">1-2</div>
                <div className="text-lg font-semibold text-gray-900">Weeks</div>
                <div className="text-gray-600">Design & Planning</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-yellow-400 mb-2">4-8</div>
                <div className="text-lg font-semibold text-gray-900">Weeks</div>
                <div className="text-gray-600">Implementation</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-yellow-400 mb-2">1</div>
                <div className="text-lg font-semibold text-gray-900">Week</div>
                <div className="text-gray-600">Final Styling</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Section CTA */}
      <div className="text-center mt-16">
        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 animate-pulse hover:animate-none shadow-lg hover:shadow-xl"
        >
          Begin Your Transformation
        </button>
      </div>
    </section>
  );
};

export default Process;