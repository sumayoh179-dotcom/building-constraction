import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Homeowner',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      rating: 5,
      text: 'Tawxiid Construction exceeded our expectations in every way. They transformed our outdated kitchen into a modern masterpiece while staying within budget and timeline. The attention to detail and professionalism was outstanding.',
      project: 'Kitchen Renovation'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Business Owner',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      rating: 5,
      text: 'Working with Tawxiid on our office expansion was seamless. Their project management skills kept everything on track, and the quality of work speaks for itself. I\'d recommend them without hesitation.',
      project: 'Commercial Office Build'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Property Developer',
      image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      rating: 5,
      text: 'As a developer, I\'ve worked with many contractors. Tawxiid stands out for their reliability, quality workmanship, and ability to handle complex projects. They\'re our go-to construction partner.',
      project: 'Multi-Unit Residential Development'
    },
    {
      id: 4,
      name: 'David Thompson',
      role: 'Homeowner',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      rating: 5,
      text: 'From the initial consultation to project completion, Tawxiid demonstrated exceptional professionalism. They listened to our vision and brought it to life beautifully. Our home addition is perfect!',
      project: 'Home Addition & Renovation'
    },
    {
      id: 5,
      name: 'Lisa Martinez',
      role: 'Restaurant Owner',
      image: 'https://images.pexels.com/photos/1181519/pexels-photo-1181519.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      rating: 5,
      text: 'The restaurant fitout was completed faster than expected with minimal disruption to our planning timeline. The team was courteous, clean, and delivered exactly what we envisioned.',
      project: 'Restaurant Fitout'
    },
    {
      id: 6,
      name: 'Robert Williams',
      role: 'Facility Manager',
      image: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
      rating: 5,
      text: 'When we needed emergency repairs after storm damage, Tawxiid responded immediately. Their quick action and quality repairs got us back to business with minimal downtime.',
      project: 'Emergency Repairs'
    }
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-5 w-5 ${
          i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about 
            working with Tawxiid Construction.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="group bg-gray-50 dark:bg-gray-800 p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-orange-500/20">
                <Quote className="h-8 w-8" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {renderStars(testimonial.rating)}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>

              {/* Project */}
              <p className="text-sm text-orange-500 font-semibold mb-4">
                {testimonial.project}
              </p>

              {/* Client Info */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16">
          <div className="bg-gradient-to-r from-orange-500/10 to-blue-500/10 p-8 rounded-xl">
            <div className="grid md:grid-cols-4 gap-6 text-center">
              <div>
                <p className="text-3xl font-bold text-orange-500">500+</p>
                <p className="text-gray-600 dark:text-gray-300">Happy Clients</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-500">98%</p>
                <p className="text-gray-600 dark:text-gray-300">Satisfaction Rate</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-500">15+</p>
                <p className="text-gray-600 dark:text-gray-300">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-orange-500">24/7</p>
                <p className="text-gray-600 dark:text-gray-300">Support Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;