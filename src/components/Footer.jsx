import React from "react";
import {
  FaLinkedin,
  FaFacebook,
  FaInstagram,
  FaArrowUp,
} from "react-icons/fa";
import { FaMedium } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "Home", to: "/" },
    { name: "Services", to: "/services" },
    { name: "Portfolio", to: "/portfolio" },
    { name: "About Us", to: "/about" },
    { name: "Blogs", to: "/blogs" },
    { name: "Contact", to: "/contact" },
  ];

  const services = [
    "Web Development",
    "WordPress Development",
    "Mobile App Development",
    "AI & Machine Learning",
    "Data Analytics",
    "Business Automation",
    "AI Agents & Chatbots",
    "Research & Development",
    "SaaS Product Development",
    "Digital Marketing",
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-primary-900 text-gray-300">
      {/* Main Footer */}
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <img src="/xtarzlab-logo.png" alt="XtarzLab" className="h-10 w-auto object-contain" />
        </div>
              <div>
                <h3 className="text-xl font-bold text-white">XtarzLab</h3>
                <span className="text-xs text-gray-400">
                  Where code meets intelligence
                </span>
              </div>
            </div>
            <p className="mb-6 leading-relaxed">
              Empowering businesses with intelligent, data-driven, and automated
              solutions that shape the future of technology.
            </p>
            <div className="flex space-x-4">
              <a
                href="https://linkedin.com/company/xtarzlab"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-300"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://medium.com/@shayanumarmuhammad"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-300"
                aria-label="Medium"
              >
                <FaMedium />
              </a>
              <a
                href="https://www.facebook.com/profile.php?id=61580509017599"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-300"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href="https://instagram.com/xtarzlab"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-primary-600 hover:text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="hover:text-white transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Our Services</h4>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="hover:text-white transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-4">Contact Us</h4>
            <div className="space-y-4">
              <div>
                <p className="font-semibold text-white mb-1">Email</p>
                <a
                  href="mailto:shayanumarmuhammad@gmail.com"
                  className="hover:text-white transition-colors"
                >
                  shayanumarmuhammad@gmail.com
                </a>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">Phone</p>
                <a
                  href="tel:+923166072085"
                  className="hover:text-white transition-colors"
                >
                  +92 3166072085
                </a>
              </div>
              <div>
                <p className="font-semibold text-white mb-1">Address</p>
                <p>
                  6th Road Rawalpindi
                  <br />
                  Islamabad, Pakistan
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-12 pt-12 border-t border-gray-800">
          <div className="max-w-2xl mx-auto text-center">
            <h4 className="text-xl font-bold text-white mb-4">Stay Updated</h4>
            <p className="mb-6">
              Subscribe to our newsletter for the latest tech insights and
              updates
            </p>
            <form className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-lg bg-white/5 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm">
              © {currentYear} XtarzLab. All Rights Reserved.
            </div>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy-policy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms-of-use" className="hover:text-white transition-colors">
                Terms of Use
              </Link>
              <Link to="/cookies-policy" className="hover:text-white transition-colors">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-primary-600 text-white rounded-full shadow-lg hover:bg-primary-700 transition-all duration-300 hover:scale-110 z-40 flex items-center justify-center"
        aria-label="Scroll to top"
      >
        <FaArrowUp />
      </button>
    </footer>
  );
};

export default Footer;
