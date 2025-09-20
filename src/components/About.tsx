import React from 'react';
import { Target, Eye, Award, Shield, Users, Wrench } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Tawxiid Construction
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            With over 15 years of experience in the construction industry, we have built our reputation 
            on quality craftsmanship, reliable service, and customer satisfaction.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Company Story */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Our Story</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Founded in 2008, Tawxiid Building Construction began as a small family business with a 
              big vision: to provide exceptional construction services that exceed expectations. What 
              started with residential renovations has grown into a full-service construction company 
              handling projects of all sizes.
            </p>
            <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Our commitment to quality, attention to detail, and customer-first approach has earned 
              us the trust of hundreds of satisfied clients throughout the region. Every project is 
              treated with the same level of care and professionalism, whether it's a small home 
              renovation or a large commercial build.
            </p>
            <div className="flex items-center space-x-4">
              <div className="bg-orange-500 text-white p-3 rounded-lg">
                <Award className="h-6 w-6" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Licensed & Insured</p>
                <p className="text-gray-600 dark:text-gray-300">Fully certified with comprehensive coverage</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1216589/pexels-photo-1216589.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Construction team at work"
              className="rounded-lg shadow-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg"></div>
          </div>
        </div>

        {/* Mission and Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <Target className="h-8 w-8 text-orange-500 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              To deliver exceptional construction services that transform our clients' visions into 
              reality while maintaining the highest standards of quality, safety, and integrity in 
              every project we undertake.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-900 p-8 rounded-lg shadow-md">
            <div className="flex items-center mb-4">
              <Eye className="h-8 w-8 text-blue-500 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Our Vision</h3>
            </div>
            <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
              To be the most trusted and respected construction company in the region, known for 
              innovation, sustainability, and creating lasting relationships with our clients and 
              community partners.
            </p>
          </div>
        </div>

        {/* Values */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white text-center mb-12">Our Core Values</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center group">
              <div className="bg-orange-100 dark:bg-orange-900/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-200 dark:group-hover:bg-orange-900/40 transition-colors">
                <Shield className="h-8 w-8 text-orange-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Integrity</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Honest, transparent business practices in everything we do</p>
            </div>

            <div className="text-center group">
              <div className="bg-blue-100 dark:bg-blue-900/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-900/40 transition-colors">
                <Award className="h-8 w-8 text-blue-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Quality</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Uncompromising standards in materials and workmanship</p>
            </div>

            <div className="text-center group">
              <div className="bg-green-100 dark:bg-green-900/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-green-200 dark:group-hover:bg-green-900/40 transition-colors">
                <Users className="h-8 w-8 text-green-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Teamwork</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Collaborative approach with clients and team members</p>
            </div>

            <div className="text-center group">
              <div className="bg-purple-100 dark:bg-purple-900/20 p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-200 dark:group-hover:bg-purple-900/40 transition-colors">
                <Wrench className="h-8 w-8 text-purple-500" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Innovation</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Embracing new technologies and sustainable practices</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;