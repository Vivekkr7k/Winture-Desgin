import React from 'react';
import { Award, Clock, Heart } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Heart,
      title: "Personalized Design",
      description: "Every project is tailored to your unique style, preferences, and lifestyle needs."
    },
    {
      icon: Award,
      title: "Luxury & Comfort",
      description: "We blend high-end aesthetics with practical functionality for everyday living."
    },
    {
      icon: Clock,
      title: "On-Time Delivery",
      description: "Professional project management ensures your dream space is completed on schedule."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              Why Choose WintureDesigns?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              For over a decade, we've been transforming spaces into extraordinary environments that tell your story. 
              Our passion lies in creating interiors that seamlessly blend beauty with functionality, 
              ensuring every detail reflects your personal vision.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {highlights.map((highlight, index) => {
              const IconComponent = highlight.icon;
              return (
                <div 
                  key={index}
                  className="text-center group hover:transform hover:scale-105 transition-all duration-300"
                >
                  <div className="w-20 h-20 bg-yellow-400 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-500 transition-colors">
                    <IconComponent className="w-10 h-10 text-black" />
                  </div>
                  <h3 className="text-2xl font-serif text-gray-900 mb-4">{highlight.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{highlight.description}</p>
                </div>
              );
            })}
          </div>

          {/* Story Section */}
          <div className="bg-white rounded-2xl p-8 md:p-12 shadow-lg">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-serif text-gray-900 mb-6">Our Story</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Founded with a vision to bring luxury and comfort to every home, WintureDesigns has evolved 
                  into a trusted name in bespoke interior design. Our philosophy centers on the belief that 
                  your space should be a reflection of who you are.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  From intimate residential projects to grand commercial spaces, we approach each design 
                  with fresh eyes and innovative solutions, ensuring that every project is a unique 
                  masterpiece tailored to your lifestyle.
                </p>
              </div>
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/6913845/pexels-photo-6913845.jpeg?auto=compress&cs=tinysrgb&w=600&h=800&fit=crop"
                  alt="Interior Designer at Work"
                  className="rounded-2xl shadow-lg w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-2xl"></div>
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
          Book a Free Consultation
        </button>
      </div>
    </section>
  );
};

export default About;