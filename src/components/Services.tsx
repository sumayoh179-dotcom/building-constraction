import React from 'react';
import { Home, Wrench, Palette, Building, Hammer, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Building className="h-12 w-12" />,
      title: 'Building Construction',
      description: 'Complete construction services for residential and commercial buildings from foundation to finish.',
      features: ['New Construction', 'Foundation Work', 'Structural Framing', 'Roofing & Siding']
    },
    {
      icon: <Wrench className="h-12 w-12" />,
      title: 'Renovation & Remodeling',
      description: 'Transform your existing space with our comprehensive renovation and remodeling services.',
      features: ['Kitchen Remodeling', 'Bathroom Renovation', 'Room Additions', 'Basement Finishing']
    },
    {
      icon: <Palette className="h-12 w-12" />,
      title: 'Interior Design',
      description: 'Professional interior design services to create beautiful, functional living and working spaces.',
      features: ['Space Planning', 'Custom Cabinetry', 'Flooring Installation', 'Paint & Finishes']
    },
    {
      icon: <Home className="h-12 w-12" />,
      title: 'Residential Services',
      description: 'Specialized residential construction and improvement services for homeowners.',
      features: ['Home Extensions', 'Garage Construction', 'Deck & Patio', 'Window & Door Installation']
    },
    {
      icon: <Hammer className="h-12 w-12" />,
      title: 'Commercial Construction',
      description: 'Professional commercial construction services for businesses and organizations.',
      features: ['Office Buildings', 'Retail Spaces', 'Warehouses', 'Restaurant Fit-outs']
    },
    {
      icon: <Zap className="h-12 w-12" />,
      title: 'Emergency Repairs',
      description: '24/7 emergency repair services to address urgent construction and maintenance needs.',
      features: ['Storm Damage Repair', 'Water Damage Restoration', 'Structural Repairs', 'Emergency Boarding']
    }
  ];

  return (
    <section id="services" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Construction Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We offer a comprehensive range of construction services to meet all your building needs, 
            from residential projects to large commercial developments.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-gray-50 dark:bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="text-orange-500 mb-6 group-hover:text-orange-600 transition-colors duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-orange-500 transition-colors duration-300">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li
                    key={featureIndex}
                    className="flex items-center text-gray-700 dark:text-gray-300"
                  >
                    <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 flex-shrink-0"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More Button */}
              <div className="mt-6">
                <button className="text-orange-500 hover:text-orange-600 font-semibold transition-colors duration-300 flex items-center group-hover:underline">
                  Learn More
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-orange-500 to-blue-500 p-8 rounded-xl text-white">
            <h3 className="text-3xl font-bold mb-4">Need a Custom Solution?</h3>
            <p className="text-xl mb-6 opacity-90">
              Every project is unique. Let's discuss your specific requirements and create a tailored solution.
            </p>
            <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-300 transform hover:scale-105">
              Get Custom Quote
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;