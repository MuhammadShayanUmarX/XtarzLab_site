import React from 'react'
import { FaLightbulb, FaRocket, FaUsers, FaLinkedin } from 'react-icons/fa'

const About = () => {
  const stats = [
    { icon: <FaLightbulb />, number: "70+", label: "Projects Completed" },
    { icon: <FaUsers />, number: "50+", label: "Happy Clients" },
    { icon: <FaRocket />, number: "5+", label: "Years Experience" },
  ]

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Vision & Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold text-sm">
              Our Vision
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Shaping the Future of Technology
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              To become a global leader in digital innovation by empowering businesses and individuals with 
              intelligent, data-driven, and automated solutions that shape the future of technology.
            </p>
          </div>

          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold text-sm">
              Our Mission
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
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
        <div className="bg-gradient-to-br from-dark-900 to-primary-900 rounded-3xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Founder Image */}
            <div className="h-[400px] lg:h-[500px] overflow-hidden">
              <img 
                src="/founder.png" 
                alt="Muhammad Shayan Umar - Founder & CEO" 
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-8 lg:p-12 text-white">
              <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full font-semibold text-sm mb-6">
                Meet Our Founder
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Muhammad Shayan Umar
              </h2>
              <p className="text-xl text-primary-200 mb-6">
                Founder & CEO
              </p>
              <div className="space-y-4 text-gray-200 leading-relaxed">
                <p>
                  Muhammad Shayan Umar, the Founder and CEO of XtarzLab, is a passionate innovator and technology 
                  enthusiast specializing in AI Agents, Web Development, and Research & Development.
                </p>
                <p>
                  With a strong background in Artificial Intelligence, Machine Learning, and Software Engineering, 
                  he has dedicated his career to creating intelligent systems that solve real-world problems.
                </p>
                <p>
                  Under his leadership, XtarzLab has evolved into a forward-thinking tech company that blends creativity 
                  with data-driven innovation. Shayan is known for his hands-on approach in developing advanced AI-driven 
                  applications, business automation systems, and research & development based digital solutions.
                </p>
                <p className="text-white font-semibold">
                  His vision is to make cutting-edge technology accessible to businesses of all sizes helping them grow 
                  smarter, faster, and more efficiently in the digital era.
                </p>
                
                {/* LinkedIn Link */}
                <div className="mt-6">
                  <a
                    href="https://www.linkedin.com/in/muhammad-shayan-umar/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-lg font-semibold hover:bg-white/20 transition-all duration-300 hover:scale-105"
                  >
                    <FaLinkedin className="text-2xl" />
                    <span>Connect on LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-primary text-white rounded-full text-2xl mb-4">
                {stat.icon}
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">{stat.number}</div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About

