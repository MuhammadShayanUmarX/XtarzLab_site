import React, { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const menuItems = [
    { name: "Home", to: "/" },
    { name: "Services", to: "/services" },
    { name: "Portfolio", to: "/portfolio" },
    { name: "Products", to: "/products" },
    { name: "About Us", to: "/about" },
    { name: "Blogs", to: "/blogs" },
    { name: "Contact", to: "/contact" },
  ];

  const adminItems = [
    { name: "Admin", to: "/admin/login" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white shadow-lg py-4"
          : "bg-white/95 backdrop-blur-sm py-6"
      }`}
    >
      <nav className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="cursor-pointer flex items-center gap-3 group">
        <div className="bg-white rounded-lg p-2 shadow-sm">
          <img
            src="/xtarzlab-logo.png"
            alt="XtarzLab"
            className="h-10 md:h-12 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </div>
            <div>
              <span className="text-2xl md:text-3xl font-bold text-primary-600 block">
                XtarzLab
              </span>
              <span className="text-xs text-gray-600 hidden md:block">
                Where code meets intelligence
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <li key={item.name}>
                <Link
                  to={item.to}
                  className={`font-medium cursor-pointer transition-all duration-300 relative group ${
                    isActive(item.to)
                      ? "text-primary-600"
                      : "text-gray-600 hover:text-primary-600"
                  }`}
                >
                  {item.name}
                  {/* Hover underline effect */}
                  <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-300 group-hover:w-full ${
                    isActive(item.to) ? "w-full" : ""
                  }`}></span>
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              to="/contact"
              className="bg-primary-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="lg:hidden text-gray-700 text-2xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div 
            id="mobile-menu"
            className="lg:hidden absolute top-full left-0 w-full bg-white shadow-lg py-4 animate-slide-down"
            role="navigation"
            aria-label="Mobile navigation menu"
          >
            <ul className="flex flex-col space-y-4 px-4">
              {menuItems.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.to}
                    onClick={toggleMenu}
                    className={`font-medium transition-all duration-300 py-3 px-4 min-h-[44px] flex items-center rounded-lg hover:bg-primary-50 ${
                      isActive(item.to)
                        ? "text-primary-600 bg-primary-50"
                        : "text-gray-600 hover:text-primary-600"
                    }`}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/admin/login"
                  onClick={toggleMenu}
                  className="font-medium transition-all duration-300 py-3 px-4 min-h-[44px] flex items-center rounded-lg hover:bg-primary-50 text-primary-600 hover:text-primary-700"
                >
                  Admin Panel
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  onClick={toggleMenu}
                  className="bg-primary-600 text-white px-6 py-4 rounded-lg font-semibold text-center min-h-[44px] flex items-center justify-center hover:bg-primary-700"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
