import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock, FaPaperPlane, FaCheckCircle, FaUsers, FaAward, FaShieldAlt, FaSpinner } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    subject: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: ''
      });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (formData.name.trim().length > 50) {
      newErrors.name = 'Name must be less than 50 characters';
    } else if (!/^[a-zA-Z\s'-]+$/.test(formData.name.trim())) {
      newErrors.name = 'Name can only contain letters, spaces, hyphens, and apostrophes';
    }
    
    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    } else if (formData.email.trim().length > 100) {
      newErrors.email = 'Email must be less than 100 characters';
    }
    
    // Company validation (optional but if provided, should be valid)
    if (formData.company.trim() && formData.company.trim().length > 100) {
      newErrors.company = 'Company name must be less than 100 characters';
    }
    
    // Subject validation
    if (!formData.subject) {
      newErrors.subject = 'Please select a project type';
    }
    
    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    } else if (formData.message.trim().length > 1000) {
      newErrors.message = 'Message must be less than 1000 characters';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setIsLoading(true);
      try {
        // Send email using EmailJS
        await emailjs.send(
          'service_bf3vm0l',        // Service ID
          'template_jqhffe8',      // Template ID
          {
            from_name: formData.name,
            from_email: formData.email,
            company: formData.company,
            subject: formData.subject,
            message: formData.message,
            current_date: new Date().toLocaleString()
          },
          'IgUOLjSbNN0UUQ4de'      // Public Key
        );
        
        setIsSubmitted(true);
        setErrors({});
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: '',
            email: '',
            company: '',
            subject: '',
            message: ''
          });
        }, 5000);
      } catch (error) {
        console.error('Error sending email:', error);
        
        // Better error handling based on error type
        if (error.code === 'NETWORK_ERROR') {
          setSubmitError('Network error. Please check your internet connection and try again.');
        } else if (error.code === 'SERVICE_ERROR') {
          setSubmitError('Service temporarily unavailable. Please try again in a few minutes.');
        } else if (error.code === 'TEMPLATE_ERROR') {
          setSubmitError('There was an issue with the email template. Please contact us directly.');
        } else {
          setSubmitError('Sorry, there was an error sending your message. Please try again or contact us directly at info@xtarzlab.com.');
        }
      } finally {
        setIsLoading(false);
      }
    } else {
      setErrors(newErrors);
    }
  };

  const contactInfo = [
    {
      icon: <FaEnvelope className="text-3xl" />,
      title: "Email Us",
      details: "shayanumarmuhammad@gmail.com",
      description: "We'll respond within 24 hours",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: <FaPhone className="text-3xl" />,
      title: "Call Us",
      details: "03166072085",
      description: "Mon-Fri from 9am to 6pm PKT",
      color: "from-green-500 to-green-600"
    },
    {
      icon: <FaMapMarkerAlt className="text-3xl" />,
      title: "Visit Us",
      details: "6th Road Rawalpindi, Islamabad, Pakistan",
      description: "Schedule a meeting at our office",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: <FaClock className="text-3xl" />,
      title: "Business Hours",
      details: "9:00 AM - 6:00 PM",
      description: "Monday to Friday (PKT)",
      color: "from-orange-500 to-orange-600"
    }
  ];


  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-primary-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px"
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Let's Build Something
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">
              Extraordinary
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
            Ready to transform your business with cutting-edge AI solutions? 
            Our expert team is here to turn your vision into reality.
          </p>
          
          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400">
            <div className="flex items-center gap-2">
              <FaUsers className="text-2xl" />
              <span className="font-semibold">50+ Happy Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <FaAward className="text-2xl" />
              <span className="font-semibold">5+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <FaShieldAlt className="text-2xl" />
              <span className="font-semibold">100% Secure</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Multiple Ways to Reach Us
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Choose the communication method that works best for you. We're here to help.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group text-center">
                <div className={`inline-flex p-6 rounded-2xl bg-gradient-to-br ${info.color} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {info.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{info.title}</h3>
                <p className="text-lg text-gray-800 font-semibold mb-2 break-all">{info.details}</p>
                <p className="text-gray-600">{info.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Start Your Project Today
              </h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                Ready to transform your business? Fill out the form below and our team will get back to you within 24 hours with a detailed project proposal.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-3xl shadow-2xl p-10 border border-gray-100">
                  {isSubmitted ? (
                    <div className="text-center py-16">
                      <div className="inline-flex p-6 rounded-full bg-green-100 mb-6">
                        <FaCheckCircle className="text-6xl text-green-500" />
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">Message Sent Successfully!</h3>
                      <p className="text-lg text-gray-600 mb-6">
                        Thank you for reaching out. Our team will review your message and get back to you within 24 hours.
                      </p>
                      <div className="bg-gray-50 rounded-2xl p-6">
                        <p className="text-sm text-gray-600">
                          <strong>What happens next?</strong><br />
                          • We'll review your requirements<br />
                          • Our team will prepare a detailed proposal<br />
                          • We'll schedule a discovery call<br />
                          • You'll receive a custom quote
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-bold text-gray-800 mb-3">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className={`w-full px-6 py-4 border-2 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 text-lg min-h-[48px] ${
                              errors.name ? 'border-red-500' : 'border-gray-200'
                            }`}
                            placeholder="Your full name"
                          />
                          {errors.name && <p className="text-red-500 text-sm mt-2">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="email" className="block text-sm font-bold text-gray-800 mb-3">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className={`w-full px-6 py-4 border-2 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 text-lg min-h-[48px] ${
                              errors.email ? 'border-red-500' : 'border-gray-200'
                            }`}
                            placeholder="your@email.com"
                          />
                          {errors.email && <p className="text-red-500 text-sm mt-2">{errors.email}</p>}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="company" className="block text-sm font-bold text-gray-800 mb-3">
                          Company Name
                        </label>
                        <input
                          type="text"
                          id="company"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full px-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 text-lg min-h-[48px]"
                          placeholder="Your company name"
                        />
                      </div>

                      <div>
                        <label htmlFor="subject" className="block text-sm font-bold text-gray-800 mb-3">
                          Project Type *
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          required
                          className={`w-full px-6 py-4 border-2 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 text-lg min-h-[48px] ${
                            errors.subject ? 'border-red-500' : 'border-gray-200'
                          }`}
                        >
                          <option value="">Select your project type</option>
                          <option value="web-development">Web Development</option>
                          <option value="mobile-app">Mobile App Development</option>
                          <option value="ai-ml">AI & Machine Learning</option>
                          <option value="data-analytics">Data Analytics & BI</option>
                          <option value="business-automation">Business Automation</option>
                          <option value="consultation">Technical Consultation</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.subject && <p className="text-red-500 text-sm mt-2">{errors.subject}</p>}
                      </div>

                      <div>
                        <label htmlFor="message" className="block text-sm font-bold text-gray-800 mb-3">
                          Project Details *
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                          rows={6}
                          className={`w-full px-6 py-4 border-2 rounded-xl focus:ring-4 focus:ring-primary-500/20 focus:border-primary-500 transition-all duration-200 text-lg resize-none min-h-[120px] ${
                            errors.message ? 'border-red-500' : 'border-gray-200'
                          }`}
                          placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                        />
                        {errors.message && <p className="text-red-500 text-sm mt-2">{errors.message}</p>}
                      </div>

                      <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full px-8 py-5 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-3 min-h-[56px] ${
                          isLoading 
                            ? 'bg-gray-400 cursor-not-allowed' 
                            : 'bg-gradient-to-r from-primary-600 to-primary-400 hover:shadow-2xl hover:scale-105'
                        }`}
                      >
                        {isLoading ? (
                          <>
                            <FaSpinner className="text-xl animate-spin" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <FaPaperPlane className="text-xl" />
                            <span>Send Project Inquiry</span>
                          </>
                        )}
                      </button>
                      
                      {/* Submit Error Display */}
                      {submitError && (
                        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                          <p className="text-red-700 text-sm">{submitError}</p>
                        </div>
                      )}
                    </form>
                  )}
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                {/* Why Choose Us */}
                <div className="bg-gradient-to-br from-primary-600 to-primary-400 rounded-3xl p-8 text-white">
                  <h3 className="text-2xl font-bold mb-6">Why Choose XtarzLab?</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start space-x-3">
                      <FaCheckCircle className="text-green-300 mt-1 flex-shrink-0" />
                      <span className="font-medium">Expert AI & ML Solutions</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <FaCheckCircle className="text-green-300 mt-1 flex-shrink-0" />
                      <span className="font-medium">Modern Web & Mobile Development</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <FaCheckCircle className="text-green-300 mt-1 flex-shrink-0" />
                      <span className="font-medium">Data-Driven Business Automation</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <FaCheckCircle className="text-green-300 mt-1 flex-shrink-0" />
                      <span className="font-medium">24/7 Support & Maintenance</span>
                    </li>
                    <li className="flex items-start space-x-3">
                      <FaCheckCircle className="text-green-300 mt-1 flex-shrink-0" />
                      <span className="font-medium">Agile Development Process</span>
                    </li>
                  </ul>
                </div>

                {/* Response Time */}
                <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Quick Response</h3>
                  <p className="text-gray-600 mb-6">
                    We typically respond to all inquiries within 24 hours. For urgent matters, please call us directly.
                  </p>
                  <div className="bg-gray-50 rounded-2xl p-6">
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Response Time:</span>
                        <span className="font-semibold text-gray-900">Within 24 hours</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Business Hours:</span>
                        <span className="font-semibold text-gray-900">Mon-Fri, 9AM-6PM</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Emergency:</span>
                        <span className="font-semibold text-primary-600">03166072085</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
