import React from 'react'
import { Helmet } from "react-helmet-async";
import { FaExternalLinkAlt, FaEye } from 'react-icons/fa'
import { useData } from '../context/DataContext'

const Portfolio = () => {
  const { projects, projectsLoading } = useData();
  
  const filteredProjects = projects

  const featuredProjects = projects.filter(project => project.featured)

  if (projectsLoading) {
    return (
      <section id="portfolio" className="pt-32 pb-24 bg-white text-gray-900 relative overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-600 mb-6">
              Our Projects
            </h2>
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
            <p className="mt-4 text-gray-600">Loading projects...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="pt-32 pb-24 bg-white text-gray-900 relative overflow-hidden">
      <Helmet>
        <title>Portfolio - AI Software Development Projects | XtarzLab | Muhammad Shayan Umar</title>
        <meta name="description" content="Explore XtarzLab's portfolio of successful AI software development projects by Muhammad Shayan Umar including web applications, mobile apps, machine learning solutions, and data analytics platforms. Serving clients worldwide." />
        <meta name="keywords" content="Muhammad Shayan Umar, portfolio, AI projects, software development portfolio, web development projects, mobile app projects, machine learning projects, data analytics projects, XtarzLab work, worldwide IT projects, global software portfolio" />
        <meta name="author" content="Muhammad Shayan Umar, XtarzLab" />
        <meta property="og:title" content="Portfolio - AI Software Development Projects | XtarzLab" />
        <meta property="og:description" content="Explore XtarzLab's portfolio of successful AI software development projects including web applications, mobile apps, machine learning solutions, and data analytics platforms." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://xtarzlab.site/portfolio" />
        <meta property="og:image" content="https://xtarzlab.site/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Portfolio - AI Software Development Projects | XtarzLab" />
        <meta name="twitter:description" content="Explore XtarzLab's portfolio of successful AI software development projects including web applications, mobile apps, machine learning solutions, and data analytics platforms." />
        <meta name="twitter:image" content="https://xtarzlab.site/logo.png" />
        <link rel="canonical" href="https://xtarzlab.site/portfolio" />
      </Helmet>
        {/* Subtle Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px"
          }}></div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-600 mb-6">
              Our Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Explore our innovative solutions that have transformed businesses and created lasting impact.
          </p>
        </div>



        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-gray-300 shadow-lg hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Quick Actions */}
                {project.liveUrl && (
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex space-x-2">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-primary-600/20 backdrop-blur-sm rounded-full hover:bg-primary-600/30 transition-colors"
                        title="View Live"
                      >
                        <FaExternalLinkAlt className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <h4 className="text-xl font-bold text-primary-600 mb-3 group-hover:text-primary-700 transition-colors">
                  {project.title}
                </h4>
                <p className="text-gray-700 text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                
                {/* Technologies */}
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-primary-600/10 backdrop-blur-sm rounded text-xs text-gray-700"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-primary-800/10 backdrop-blur-sm rounded text-xs text-gray-700">
                      +{project.technologies.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-20">
            <div className="bg-primary-600 rounded-2xl p-12 text-white relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                backgroundSize: "40px 40px"
              }}></div>
            </div>
            
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                Ready to Start Your Project?
              </h3>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Let's create something amazing together. Get in touch and let's discuss your next big idea.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center px-8 py-4 bg-primary-700 text-white rounded-lg font-semibold hover:bg-primary-800 transition-all duration-300 shadow-lg"
              >
                Start Your Project
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Portfolio
