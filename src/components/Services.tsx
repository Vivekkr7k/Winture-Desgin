import React from 'react';
import { Home, Palette, Eye, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Home,
      title: "Full Home Design",
      description: "Complete interior transformation from concept to completion, including furniture selection, color schemes, and layout optimization.",
      features: ["Space planning", "Furniture selection", "Color consultation", "Project coordination"]
    },
    {
      icon: Palette,
      title: "Room Makeover",
      description: "Transform individual rooms with focused design solutions that maximize both style and functionality within your budget.",
      features: ["Single room focus", "Styling advice", "Decor recommendations", "Budget optimization"]
    },
    {
      icon: Eye,
      title: "3D Visualization",
      description: "See your space before construction begins with detailed 3D renderings and virtual walkthroughs of your future interior.",
      features: ["Photorealistic renders", "Virtual tours", "Material previews", "Design variations"]
    },
    {
      icon: CheckCircle,
      title: "Project Management",
      description: "Full project oversight from initial consultation through final installation, ensuring seamless execution of your design vision.",
      features: ["Timeline management", "Contractor coordination", "Quality control", "Installation supervision"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From complete home transformations to focused room makeovers, 
              we offer comprehensive interior design services tailored to your needs and budget.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
                >
                  <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-yellow-400 rounded-full flex items-center justify-center">
                        <IconComponent className="w-8 h-8 text-black" />
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-2xl font-serif text-gray-900 mb-4">{service.title}</h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                      
                      <ul className="space-y-2">
                        {service.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-center text-gray-600">
                            <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3 flex-shrink-0"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="text-center mt-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-3xl font-serif text-gray-900 mb-4">
                Not sure which service you need?
              </h3>
              <p className="text-gray-600 mb-6">
                Schedule a free consultation and we'll help you determine the best approach for your project.
              </p>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105"
              >
                Get Free Consultation
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;