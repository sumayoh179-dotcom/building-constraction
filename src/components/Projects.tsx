import React, { useState } from 'react';
import { ExternalLink, Calendar, MapPin, Users } from 'lucide-react';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'residential', name: 'Residential' },
    { id: 'commercial', name: 'Commercial' },
    { id: 'renovation', name: 'Renovation' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Modern Family Home',
      category: 'residential',
      image: 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'A stunning 3,500 sq ft contemporary home featuring open-concept design, smart home technology, and sustainable materials.',
      location: 'Suburbs, City',
      duration: '8 months',
      team: '12 professionals',
      details: 'This project showcased our expertise in modern residential construction with energy-efficient systems and premium finishes.'
    },
    {
      id: 2,
      title: 'Downtown Office Complex',
      category: 'commercial',
      image: 'https://images.pexels.com/photos/325229/pexels-photo-325229.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'A 50,000 sq ft mixed-use development combining office spaces, retail units, and underground parking.',
      location: 'Downtown District',
      duration: '18 months',
      team: '25 professionals',
      details: 'Complex urban construction project requiring careful coordination with city planning and multiple stakeholders.'
    },
    {
      id: 3,
      title: 'Historic Home Renovation',
      category: 'renovation',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Complete restoration of a 1920s heritage home while preserving original character and adding modern amenities.',
      location: 'Historic District',
      duration: '10 months',
      team: '8 specialists',
      details: 'Delicate restoration work requiring specialized techniques to preserve historical integrity while modernizing systems.'
    },
    {
      id: 4,
      title: 'Luxury Condominium',
      category: 'residential',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'High-end 20-unit condominium building with premium finishes, rooftop amenities, and panoramic city views.',
      location: 'Uptown Area',
      duration: '14 months',
      team: '20 professionals',
      details: 'Luxury multi-residential project featuring custom millwork, imported materials, and state-of-the-art building systems.'
    },
    {
      id: 5,
      title: 'Retail Shopping Center',
      category: 'commercial',
      image: 'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Modern retail complex with 15 storefronts, food court, and ample parking facilities.',
      location: 'Commercial Zone',
      duration: '12 months',
      team: '18 professionals',
      details: 'Large-scale retail development project with focus on accessibility, traffic flow, and tenant customization.'
    },
    {
      id: 6,
      title: 'Kitchen & Bath Remodel',
      category: 'renovation',
      image: 'https://images.pexels.com/photos/2724748/pexels-photo-2724748.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Complete transformation of kitchen and master bathroom with custom cabinetry and luxury fixtures.',
      location: 'Residential Area',
      duration: '3 months',
      team: '6 specialists',
      details: 'Interior renovation showcasing our attention to detail in custom millwork and premium material selection.'
    }
  ];

  const filteredProjects = selectedCategory === 'all' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Our Featured Projects
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore our portfolio of completed projects showcasing quality craftsmanship 
            and innovative construction solutions across various sectors.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                selectedCategory === category.id
                  ? 'bg-orange-500 text-white shadow-lg transform scale-105'
                  : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-orange-100 dark:hover:bg-gray-600'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white dark:bg-gray-900 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="bg-orange-500 hover:bg-orange-600 p-2 rounded-full">
                    <ExternalLink className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Project Info */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-orange-500 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Project Details */}
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center text-gray-500 dark:text-gray-400">
                    <MapPin className="h-4 w-4 mr-2" />
                    {project.location}
                  </div>
                  <div className="flex items-center text-gray-500 dark:text-gray-400">
                    <Calendar className="h-4 w-4 mr-2" />
                    {project.duration}
                  </div>
                  <div className="flex items-center text-gray-500 dark:text-gray-400">
                    <Users className="h-4 w-4 mr-2" />
                    {project.team}
                  </div>
                </div>

                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  {project.details}
                </p>

                {/* View Project Button */}
                <button className="w-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 py-2 rounded-lg font-semibold hover:bg-orange-500 hover:text-white transition-colors duration-300">
                  View Project Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Download Brochure CTA */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center bg-white dark:bg-gray-900 p-6 rounded-xl shadow-lg">
            <div className="mr-4">
              <h4 className="text-lg font-bold text-gray-900 dark:text-white">Want to see more projects?</h4>
              <p className="text-gray-600 dark:text-gray-300">Download our complete portfolio brochure</p>
            </div>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-300 whitespace-nowrap">
              Download Brochure
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;