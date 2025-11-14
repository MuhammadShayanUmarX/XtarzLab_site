import React from "react";
import { Helmet } from "react-helmet-async";
import Hero from "../components/Hero";
import ServicesCarousel from "../components/ServicesCarousel";
import TechStack from "../components/TechStack";
import Testimonials from "../components/Testimonials";

const HomePage = () => {
  return (
    <div>
      <Helmet>
        <title>XtarzLab - Leading AI-Powered Software Development Company | Muhammad Shayan Umar</title>
        <meta name="description" content="XtarzLab, founded by Muhammad Shayan Umar, specializes in AI software development, creating intelligent, scalable digital solutions. Serving clients worldwide. We offer web development, mobile apps, AI & ML, data analytics, and business automation services. Global IT company, worldwide software development." />
        <meta name="keywords" content="Muhammad Shayan Umar, xtarzlab, AI software development, artificial intelligence, machine learning, web development, mobile app development, data analytics, business automation, worldwide IT company, global software development, international AI solutions, remote software development, offshore development, IT company, software development services" />
        <meta name="author" content="Muhammad Shayan Umar, XtarzLab" />
        <meta name="distribution" content="global" />
        <meta name="coverage" content="Worldwide" />
        <meta property="og:title" content="XtarzLab - Leading AI-Powered Software Development Company | Muhammad Shayan Umar" />
        <meta property="og:description" content="Transform your business with cutting-edge AI solutions by Muhammad Shayan Umar. Expert software development, machine learning, and data analytics services. Serving clients worldwide." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://xtarzlab.site" />
        <meta property="og:image" content="https://xtarzlab.site/logo.png" />
        <meta property="og:image:alt" content="XtarzLab - AI Software Development Company" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="XtarzLab - Leading AI-Powered Software Development Company | Muhammad Shayan Umar" />
        <meta name="twitter:description" content="Transform your business with cutting-edge AI solutions. Expert software development, machine learning, and data analytics services in Pakistan." />
        <meta name="twitter:image" content="https://xtarzlab.site/logo.png" />
        <link rel="canonical" href="https://xtarzlab.site" />
        <script type="application/ld+json">{`
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          "name": "XtarzLab - AI-Powered Software Development Company",
          "description": "Leading AI-Powered Software Development Company by Muhammad Shayan Umar, based in Rawalpindi, Pakistan",
          "url": "https://xtarzlab.site",
          "mainEntity": {
            "@type": "Organization",
            "name": "XtarzLab",
            "founder": {
              "@type": "Person",
              "name": "Muhammad Shayan Umar"
            }
          }
        }
        `}</script>
      </Helmet>
      <Hero />

      {/* Quick Overview Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
              Leading AI-Powered Software Development Company
            </h2>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              AI software development is at the core of what XtarzLab offers. We
              specialize in creating intelligent, scalable digital solutions
              tailored to meet your business needs and drive growth in today's
              fast-paced digital landscape.
            </p>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
            <div className="text-center group">
              <div className="text-4xl font-bold text-slate-900 mb-2 group-hover:scale-110 transition-transform duration-300">
                70+
              </div>
              <div className="text-gray-600 font-medium">
                Projects Completed
              </div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-slate-900 mb-2 group-hover:scale-110 transition-transform duration-300">
                50+
              </div>
              <div className="text-gray-600 font-medium">Happy Clients</div>
            </div>
            <div className="text-center group">
              <div className="text-4xl font-bold text-slate-900 mb-2 group-hover:scale-110 transition-transform duration-300">5+</div>
              <div className="text-gray-600 font-medium">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <ServicesCarousel />

      {/* Tech Stack Section */}
      <TechStack />

      {/* Testimonials Section */}
      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Let's discuss how our AI-powered solutions can drive your business forward. 
            Get in touch with our experts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/services" 
              className="bg-white text-slate-900 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300"
            >
              Explore Our Services
            </a>
            <a 
              href="/contact" 
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-slate-900 transition-all duration-300"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
