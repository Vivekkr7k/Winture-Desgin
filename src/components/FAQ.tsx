import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How much does interior design services cost?",
      answer: "Our pricing varies based on project scope, size, and complexity. We offer flexible packages starting from room-specific makeovers to complete home transformations. During your free consultation, we'll provide a detailed quote tailored to your budget and needs."
    },
    {
      question: "How long does a typical interior design project take?",
      answer: "Project timelines depend on scope and complexity. A single room makeover typically takes 2-4 weeks, while full home designs can take 6-12 weeks. We'll provide a detailed timeline during your consultation and keep you updated throughout the process."
    },
    {
      question: "Do you work with existing furniture and decor?",
      answer: "Absolutely! We love incorporating pieces that have sentimental value or are in excellent condition. During our consultation, we'll assess your existing items and create a design plan that blends new and existing elements seamlessly."
    },
    {
      question: "What's included in the free consultation?",
      answer: "Your free consultation includes a space assessment, discussion of your style preferences and lifestyle needs, preliminary design ideas, project timeline overview, and a detailed proposal with transparent pricing. There's no obligation to proceed."
    },
    {
      question: "Do you handle contractor coordination and project management?",
      answer: "Yes, we offer comprehensive project management services. We coordinate with trusted contractors, oversee construction work, manage timelines, and ensure quality standards are met. You can relax while we handle all the details."
    },
    {
      question: "Can you work within my budget?",
      answer: "We believe great design is achievable at any budget level. We'll work with you to prioritize elements that make the biggest impact and suggest phased approaches if needed. Our goal is to maximize your investment and deliver exceptional results."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Get answers to the most common questions about our interior design services.
            </p>
          </div>

          {/* FAQ Items */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-6 text-left flex items-center justify-between bg-white hover:bg-gray-50 transition-colors duration-300"
                >
                  <h3 className="text-lg md:text-xl font-semibold text-gray-900 pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <Minus className="w-6 h-6 text-yellow-400 flex-shrink-0" />
                  ) : (
                    <Plus className="w-6 h-6 text-gray-400 flex-shrink-0" />
                  )}
                </button>
                
                {openIndex === index && (
                  <div className="px-6 pb-6">
                    <div className="border-t border-gray-100 pt-6">
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Additional Support */}
          <div className="text-center mt-12">
            <p className="text-gray-600 mb-4">Still have questions?</p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 animate-pulse hover:animate-none shadow-lg hover:shadow-xl"
            >
              Get Personalized Answers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;