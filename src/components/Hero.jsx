import React, { useState, useEffect } from "react";
import { FaArrowRight, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { Link } from "react-router-dom";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Your Product Partner for Tackling Your Digital Frontier",
      subtitle:
        "Transform your vision into reality with cutting-edge technology solutions",
      cta: "Explore Services",
      ctaLink: "/services",
      stats: "70+ Projects Delivered",
      rating: "5.0"
    },
    {
      title: "Unlock the Power of AI with Us",
      subtitle:
        "Intelligent solutions that drive innovation and business growth",
      cta: "Learn More",
      ctaLink: "/about",
      stats: "50+ Happy Clients",
      rating: "5.0"
    },
    {
      title: "Empowering Businesses Through Innovation",
      subtitle:
        "Data-driven, automated solutions that shape the future of technology",
      cta: "Discover More",
      ctaLink: "/blogs",
      stats: "5+ Years Experience",
      rating: "5.0"
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section
      id="hero"
        className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-900 via-primary-800 to-primary-900 text-white pt-24 overflow-hidden"
    >
      {/* Hero Background Video */}
      <div className="absolute inset-0">
        <video
          className="absolute inset-0 w-full h-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          quality="high"
        >
          <source src="/hero_section_video.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-900/50 via-primary-800/40 to-primary-900/50"></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "50px 50px"
          }}></div>
        </div>
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="space-y-8">

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white">
              {slides[currentSlide].title}
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
              {slides[currentSlide].subtitle}
            </p>
            
            
            {/* CTA Button */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to={slides[currentSlide].ctaLink}
                className="group inline-flex items-center space-x-3 bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300 shadow-lg"
              >
                <span>{slides[currentSlide].cta}</span>
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;
