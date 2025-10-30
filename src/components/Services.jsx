import React from 'react'
import { 
  FaCode, 
  FaWordpress, 
  FaMobileAlt, 
  FaBrain, 
  FaChartLine, 
  FaCog, 
  FaRobot,
  FaFlask,
  FaCloud,
  FaBullhorn
} from 'react-icons/fa'
import { useData } from '../context/DataContext'

const Services = () => {
  const { services, servicesLoading } = useData();
  
  if (servicesLoading) {
    return (
      <section id="services" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-600 mb-6">
              What We Offer
            </h2>
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
            </div>
            <p className="mt-4 text-gray-600">Loading services...</p>
          </div>
        </div>
      </section>
    );
  }

  const iconMap = {
    'FaCode': <FaCode className="text-5xl" />,
    'FaWordpress': <FaWordpress className="text-5xl" />,
    'FaMobileAlt': <FaMobileAlt className="text-5xl" />,
    'FaBrain': <FaBrain className="text-5xl" />,
    'FaChartLine': <FaChartLine className="text-5xl" />,
    'FaCog': <FaCog className="text-5xl" />,
    'FaRobot': <FaRobot className="text-5xl" />,
    'FaFlask': <FaFlask className="text-5xl" />,
    'FaCloud': <FaCloud className="text-5xl" />,
    'FaBullhorn': <FaBullhorn className="text-5xl" />
  };

  const servicesData = [
    {
      icon: <FaCode className="text-5xl" />,
      title: "Web Development",
      description: "Create responsive, high-performance websites and full-stack solutions that engage your audience and boost conversions.",
      color: "bg-primary-600"
    },
    {
      icon: <FaWordpress className="text-5xl" />,
      title: "WordPress Development",
      description: "Custom WordPress themes, plugins, and optimized sites tailored to your brand and business requirements.",
      color: "bg-primary-700"
    },
    {
      icon: <FaMobileAlt className="text-5xl" />,
      title: "Mobile App Development",
      description: "Deliver seamless mobile experiences on Android, iOS, and cross-platform that increase customer engagement and brand loyalty.",
      color: "bg-primary-700"
    },
    {
      icon: <FaBrain className="text-5xl" />,
      title: "AI / Machine Learning",
      description: "Automate workflows, uncover actionable insights, and accelerate innovation with custom AI models and intelligent applications.",
      color: "bg-primary-600"
    },
    {
      icon: <FaChartLine className="text-5xl" />,
      title: "Data Analytics & BI",
      description: "Gain valuable insights and optimize decisions through advanced analytics, data visualization, and real-time dashboards.",
      color: "bg-primary-600"
    },
    {
      icon: <FaCog className="text-5xl" />,
      title: "Business Automation",
      description: "Streamline operations with workflow automation and AI-driven process optimization for maximum efficiency.",
      color: "bg-primary-700"
    },
    {
      icon: <FaRobot className="text-5xl" />,
      title: "AI Agents & Chatbots",
      description: "Custom GPT-based assistants, intelligent chatbots, and automation bots that enhance customer experience.",
      color: "bg-primary-600"
    },
    {
      icon: <FaFlask className="text-5xl" />,
      title: "Research & Development",
      description: "Innovative AI projects and cutting-edge research solutions that push the boundaries of technology.",
      color: "bg-primary-700"
    },
    {
      icon: <FaCloud className="text-5xl" />,
      title: "SaaS Product Development",
      description: "Build scalable, cloud-based software solutions with subscription models, user management, and automated billing systems.",
      color: "bg-primary-700"
    },
    {
      icon: <FaBullhorn className="text-5xl" />,
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies including SEO, social media, content marketing, and PPC campaigns to boost your online presence.",
      color: "bg-primary-700"
    }
  ]

  return (
    <section id="services" className="py-24 bg-gray-50 relative overflow-hidden">
      
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-block px-6 py-3 bg-primary-600 text-white rounded-full font-semibold text-sm mb-6">
            Our Services
          </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary-600 mb-6">
            What We Offer
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Comprehensive technology solutions tailored to your business needs. 
            We deliver excellence through innovation and expertise.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={service.id || index}
              className="group bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 min-h-[320px] flex flex-col border border-gray-200 relative overflow-hidden"
            >
              {/* Hover Effect Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.color || 'bg-primary-600'} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Icon Container */}
              <div className={`inline-flex p-5 rounded-xl ${service.color || 'bg-primary-600'} text-white mb-6 group-hover:scale-105 transition-all duration-300 shadow-lg`}>
                {iconMap[service.icon] || <FaCode className="text-5xl" />}
              </div>
              
              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-primary-600 mb-4 group-hover:text-primary-700 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed flex-grow text-sm">
                  {service.description}
                </p>
                {service.price && (
                  <p className="text-sm font-semibold text-primary-600 mb-2 mt-2">
                    {service.price}
                  </p>
                )}
                
                {/* Learn More Link */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a href="#" className="inline-flex items-center text-sm font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                    Learn More
                    <svg className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-primary-600 rounded-2xl p-12 text-white">
            <h3 className="text-3xl font-bold mb-4">
              Leading AI-Powered Software Development Company
            </h3>
            <p className="text-lg mb-8 max-w-3xl mx-auto">
              AI software development is at the core of what XtarzLab offers. We specialize in creating intelligent, 
              scalable digital solutions tailored to meet your business needs and drive growth in today's fast-paced digital landscape.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services

