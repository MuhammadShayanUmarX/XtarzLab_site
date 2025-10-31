import React from 'react'
import { FaLightbulb, FaRocket, FaUsers, FaLinkedin } from 'react-icons/fa'
import { useData } from '../context/DataContext'

const About = () => {
  const { teamMembers } = useData();
  
  const stats = [
    { icon: <FaLightbulb />, number: "70+", label: "Projects Completed" },
    { icon: <FaUsers />, number: "50+", label: "Happy Clients" },
    { icon: <FaRocket />, number: "5+", label: "Years Experience" },
  ]

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-white to-neutral-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 right-20 w-64 h-64 bg-gray-100/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-gray-100/30 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary-600 text-white rounded-full font-semibold text-sm">
              Our Vision
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-600">
              Shaping the Future of Technology
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              To become a global leader in digital innovation by empowering businesses and individuals with 
              intelligent, data-driven, and automated solutions that shape the future of technology.
            </p>
          </div>

          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary-700 text-white rounded-full font-semibold text-sm">
              Our Mission
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary-600">
              Delivering Transformative Solutions
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              At XtarzLab, our mission is to deliver transformative digital solutions through cutting-edge web development, 
              AI/ML innovations, and business automation. We aim to bridge the gap between technology and impact by helping 
              organizations optimize their operations, make smarter decisions, and accelerate growth through research, 
              creativity, and innovation.
            </p>
          </div>
        </div>

        {/* Founder Section */}
        <div className="mb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Founder Image */}
              <div className="relative">
                <div className="relative h-[350px] lg:h-[400px] rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-gray-50 to-gray-100">
                  <img
                    src="/founder.png"
                    alt="Muhammad Shayan Umar - Founder & CEO"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div className="inline-block px-4 py-2 bg-primary-600 text-white rounded-full font-semibold text-sm mb-6">
                  Meet Our Founder
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-600">
                  Muhammad Shayan Umar
                </h2>
                <p className="text-xl text-gray-600 font-medium mb-6">
                  Founder & CEO
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                  A visionary leader with 5+ years of experience in AI and software development. 
                  Passionate about creating innovative solutions that transform businesses and drive growth.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-8">
                  Under his leadership, XtarzLab has grown from a startup to a leading AI development company, 
                  delivering cutting-edge solutions to clients worldwide.
                </p>
                <div className="flex items-center space-x-4">
                  <a
                    href="https://www.linkedin.com/in/muhammad-shayan-umar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300 shadow-lg"
                  >
                    <FaLinkedin className="text-lg" />
                    <span>Connect on LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Team Member Section */}
        <div className="mt-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-primary-600">
              Our Team
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Meet the talented individuals behind XtarzLab's innovative solutions
            </p>
          </div>

          {/* Team Members Grid */}
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={member.id} className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group hover:scale-105 border border-gray-200">
                <div className="text-center">
                  {/* Team Member Image */}
                  <div className="relative mb-6">
                    <div className="w-32 h-32 mx-auto rounded-full overflow-hidden shadow-lg">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 rounded-full bg-primary-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>

                  {/* Team Member Info */}
                  <div>
                    <h3 className="text-2xl font-bold text-primary-600 mb-2">{member.name}</h3>
                    <p className="text-lg text-gray-600 font-medium mb-4">{member.position}</p>
                    
                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {member.description}
                    </p>

                    {/* Social Links */}
                    {member.linkedin && (
                      <div className="flex justify-center">
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center text-white hover:scale-110 transition-transform duration-300 shadow-lg"
                          aria-label="LinkedIn"
                        >
                          <FaLinkedin className="text-lg" />
                        </a>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/20">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 text-white rounded-2xl text-3xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                {stat.icon}
              </div>
              <div className="text-5xl font-bold text-primary-600 mb-3 group-hover:text-primary-700 transition-colors duration-300">{stat.number}</div>
              <div className="text-gray-600 font-semibold text-lg">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About