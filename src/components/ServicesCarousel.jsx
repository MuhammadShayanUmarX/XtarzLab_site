import React, { useState, useEffect } from 'react'
import { 
  FaCode, 
  FaWordpress, 
  FaMobileAlt, 
  FaBrain, 
  FaChartLine, 
  FaCog, 
  FaRobot,
  FaFlask,
  FaBullhorn,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa'

const ServicesCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % Math.ceil(services.length / itemsPerView));
    }, 4000);
    return () => clearInterval(timer);
  }, [itemsPerView]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(services.length / itemsPerView));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(services.length / itemsPerView)) % Math.ceil(services.length / itemsPerView));
  };

  const services = [
    {
      icon: <FaCode className="text-5xl" />,
      title: "Web Development",
      description: "Create responsive, high-performance websites and full-stack solutions that engage your audience and boost conversions.",
      color: "bg-primary-800"
    },
    {
      icon: <FaWordpress className="text-5xl" />,
      title: "WordPress Development",
      description: "Custom WordPress themes, plugins, and optimized sites tailored to your brand and business requirements.",
      color: "bg-slate-800"
    },
    {
      icon: <FaMobileAlt className="text-5xl" />,
      title: "Mobile App Development",
      description: "Deliver seamless mobile experiences on Android, iOS, and cross-platform that increase customer engagement and brand loyalty.",
      color: "bg-slate-700"
    },
    {
      icon: <FaBrain className="text-5xl" />,
      title: "AI / Machine Learning",
      description: "Automate workflows, uncover actionable insights, and accelerate innovation with custom AI models and intelligent applications.",
      color: "bg-slate-800"
    },
    {
      icon: <FaChartLine className="text-5xl" />,
      title: "Data Analytics & BI",
      description: "Gain valuable insights and optimize decisions through advanced analytics, data visualization, and real-time dashboards.",
      color: "bg-primary-800"
    },
    {
      icon: <FaCog className="text-5xl" />,
      title: "Business Automation",
      description: "Streamline operations with workflow automation and AI-driven process optimization for maximum efficiency.",
      color: "bg-slate-800"
    },
    {
      icon: <FaRobot className="text-5xl" />,
      title: "AI Agents & Chatbots",
      description: "Custom GPT-based assistants, intelligent chatbots, and automation bots that enhance customer experience.",
      color: "bg-slate-700"
    },
    {
      icon: <FaFlask className="text-5xl" />,
      title: "Research & Development",
      description: "Innovative AI projects and cutting-edge research solutions that push the boundaries of technology.",
      color: "bg-primary-800"
    },
    {
      icon: <FaBullhorn className="text-5xl" />,
      title: "Digital Marketing",
      description: "Comprehensive digital marketing strategies including SEO, social media, content marketing, and PPC campaigns to boost your online presence.",
      color: "bg-slate-700"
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

        {/* Services Carousel */}
        <div className="relative">
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: Math.ceil(services.length / itemsPerView) }).map((_, slideIndex) => (
                <div key={slideIndex} className="w-full flex-shrink-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.slice(slideIndex * itemsPerView, (slideIndex + 1) * itemsPerView).map((service, index) => (
                      <div
                        key={index}
                        className="bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
                      >
                        <div className={`inline-flex p-4 rounded-lg ${service.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                          {service.icon}
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-4">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10"
            aria-label="Previous services"
          >
            <FaChevronLeft className="text-xl" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 z-10"
            aria-label="Next services"
          >
            <FaChevronRight className="text-xl" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 space-x-2">
            {Array.from({ length: Math.ceil(services.length / itemsPerView) }).map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  currentSlide === index 
                    ? 'bg-slate-600 scale-125' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-primary-800 rounded-2xl p-12 text-white">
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

export default ServicesCarousel
