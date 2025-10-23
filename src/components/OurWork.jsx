import React from 'react'
import { FaExternalLinkAlt, FaCode, FaBrain, FaGlobe, FaMobile, FaGraduationCap, FaDatabase, FaHeartbeat } from 'react-icons/fa'

const OurWork = () => {
  const projects = [
    {
      id: 1,
      title: "Paddington Alimentari",
      category: "Restaurant Website",
      description: "Authentic Italian café website showcasing menu, ambiance, and contact details with modern design and responsive layout.",
      image: "/project1.png",
      liveLink: "https://paddington-alimentari-cafe.vercel.app/",
      technologies: ["React", "Tailwind CSS", "Vite", "Responsive Design"],
      icon: <FaGlobe className="text-2xl" />
    },
    {
      id: 2,
      title: "Thyroid Detection System",
      category: "AI/ML & Flutter App",
      description: "AI-powered medical diagnosis system with Flutter mobile application for early thyroid detection using deep learning techniques with high accuracy.",
      image: "/thyroid-project.png",
      technologies: ["Python", "TensorFlow", "Deep Learning", "Flutter", "Mobile App", "Medical AI"],
      icon: <FaMobile className="text-2xl" />
    },
    {
      id: 3,
      title: "StudyAssistant",
      category: "AI Learning Platform",
      description: "AI-powered learning platform that transforms study experience with intelligent tools for generating study guides, practice questions, explanations, and assignments.",
      image: "/studyassistant.png",
      liveLink: "https://xtarz-learn-1.vercel.app/",
      technologies: ["React", "AI Integration", "Vercel", "Learning Tools", "Study Platform"],
      icon: <FaGraduationCap className="text-2xl" />
    },
    {
      id: 4,
      title: "SQL Agents",
      category: "AI Database Assistant",
      description: "Intelligent SQL agents that help automate database operations, generate queries, and provide database management assistance using advanced AI technology.",
      image: "/sqlagent.png",
      technologies: ["Python", "SQL", "AI Agents", "Database Management", "Automation", "Machine Learning"],
      icon: <FaDatabase className="text-2xl" />
    },
    {
      id: 5,
      title: "Liver Disease Detection",
      category: "Research & Development",
      description: "Advanced medical AI system for liver disease detection built on Flutter platform, combining research-driven algorithms with mobile application for early diagnosis.",
      image: "/liver.png",
      technologies: ["Flutter", "Python", "Machine Learning", "Medical AI", "Research", "Mobile App"],
      icon: <FaHeartbeat className="text-2xl" />
    }
  ]

  return (
    <section id="our-work" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold text-sm mb-4">
            Our Work
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Recent Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore some of our recent successful projects and see how we've helped clients achieve their goals.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group border border-gray-100"
            >
              {/* Project Image */}
              <div className="relative overflow-hidden h-48">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg p-3">
                    {project.icon}
                  </div>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-primary-600 bg-primary-100 px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                  {project.liveLink && (
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-primary-600 transition-colors duration-300"
                      title="View Live Site"
                    >
                      <FaExternalLinkAlt />
                    </a>
                  )}
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Button */}
                {project.liveLink && (
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-300 flex items-center justify-center space-x-2"
                  >
                    <FaExternalLinkAlt />
                    <span>View Project</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Ready to start your next project?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Start Your Project
          </a>
        </div>
      </div>
    </section>
  )
}

export default OurWork
