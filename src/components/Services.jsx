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
  FaCloud
} from 'react-icons/fa'

const Services = () => {
  const services = [
    {
      icon: <FaCode className="text-5xl" />,
      title: "Web Development",
      description: "Create responsive, high-performance websites and full-stack solutions that engage your audience and boost conversions.",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <FaWordpress className="text-5xl" />,
      title: "WordPress Development",
      description: "Custom WordPress themes, plugins, and optimized sites tailored to your brand and business requirements.",
      color: "from-indigo-500 to-indigo-600"
    },
    {
      icon: <FaMobileAlt className="text-5xl" />,
      title: "Mobile App Development",
      description: "Deliver seamless mobile experiences on Android, iOS, and cross-platform that increase customer engagement and brand loyalty.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: <FaBrain className="text-5xl" />,
      title: "AI / Machine Learning",
      description: "Automate workflows, uncover actionable insights, and accelerate innovation with custom AI models and intelligent applications.",
      color: "from-pink-500 to-pink-600"
    },
    {
      icon: <FaChartLine className="text-5xl" />,
      title: "Data Analytics & BI",
      description: "Gain valuable insights and optimize decisions through advanced analytics, data visualization, and real-time dashboards.",
      color: "from-red-500 to-red-600"
    },
    {
      icon: <FaCog className="text-5xl" />,
      title: "Business Automation",
      description: "Streamline operations with workflow automation and AI-driven process optimization for maximum efficiency.",
      color: "from-orange-500 to-orange-600"
    },
    {
      icon: <FaRobot className="text-5xl" />,
      title: "AI Agents & Chatbots",
      description: "Custom GPT-based assistants, intelligent chatbots, and automation bots that enhance customer experience.",
      color: "from-teal-500 to-teal-600"
    },
    {
      icon: <FaFlask className="text-5xl" />,
      title: "Research & Development",
      description: "Innovative AI projects and cutting-edge research solutions that push the boundaries of technology.",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <FaCloud className="text-5xl" />,
      title: "SaaS Product Development",
      description: "Build scalable, cloud-based software solutions with subscription models, user management, and automated billing systems.",
      color: "from-cyan-500 to-cyan-600"
    }
  ]

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What We Offer
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We combine strategy, design, and technology to craft custom software solutions that drive measurable results.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group min-h-[280px] flex flex-col"
            >
              <div className={`inline-flex p-4 rounded-lg bg-gradient-to-br ${service.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed flex-grow">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-primary-600 to-primary-400 rounded-2xl p-12 text-white">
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

