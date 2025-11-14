import React from 'react';
import { Helmet } from "react-helmet-async";
import { FaRocket, FaCog, FaBrain, FaShoppingCart, FaShareAlt, FaRobot } from 'react-icons/fa';

const ProductsPage = () => {
  return (
    <div className="pt-24 min-h-screen bg-white">
      <Helmet>
        <title>AI Products - XtarzMedia Hub & XtarVA | XtarzLab | Muhammad Shayan Umar</title>
        <meta name="description" content="Discover our revolutionary AI products by XtarzLab (Muhammad Shayan Umar): XtarzMedia Hub for social media automation and XtarVA for e-commerce virtual assistance. Available worldwide. Coming soon in 2026." />
        <meta name="keywords" content="Muhammad Shayan Umar, AI products, XtarzMedia Hub, XtarVA, social media AI, e-commerce AI, virtual assistant, AI automation, coming soon, AI tools, worldwide AI products, global AI solutions" />
        <meta name="author" content="Muhammad Shayan Umar, XtarzLab" />
        <meta property="og:title" content="AI Products - XtarzMedia Hub & XtarVA | XtarzLab" />
        <meta property="og:description" content="Discover our revolutionary AI products: XtarzMedia Hub for social media automation and XtarVA for e-commerce virtual assistance." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://xtarzlab.site/products" />
        <meta property="og:image" content="https://xtarzlab.site/logo.png" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="AI Products - XtarzMedia Hub & XtarVA | XtarzLab" />
        <meta name="twitter:description" content="Discover our revolutionary AI products: XtarzMedia Hub for social media automation and XtarVA for e-commerce virtual assistance." />
        <meta name="twitter:image" content="https://xtarzlab.site/logo.png" />
        <link rel="canonical" href="https://xtarzlab.site/products" />
      </Helmet>
      {/* Hero Section */}
      <section className="py-24 bg-primary-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px"
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Revolutionary
            <span className="block text-white">
              AI Products
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
            We're building the next generation of AI-powered products that will transform how businesses operate, 
            make decisions, and deliver value to their customers.
          </p>
          
          {/* Coming Soon Badge */}
          <div className="inline-flex items-center space-x-3 bg-white text-slate-900 px-8 py-4 rounded-full font-bold text-lg shadow-2xl">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            <span>Launching Soon</span>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-slate-900">
              Our AI Products
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Revolutionary AI-powered products that will transform how businesses operate and deliver value
            </p>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* XtarzMedia Hub */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group hover:scale-105 border border-gray-200">
              {/* Product Image */}
              <div className="relative mb-6 h-48 bg-gray-100 rounded-xl overflow-hidden">
                <img 
                  src="/mediahub.png" 
                  alt="XtarzMedia Hub" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white text-xl">
                    <FaShareAlt />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-slate-700">
                    Social Media AI
                  </div>
                </div>
              </div>

              <div className="flex items-center mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">XtarzMedia Hub</h3>
                  <div className="inline-flex items-center space-x-2 bg-gray-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse"></div>
                    <span>Coming Soon</span>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-6">
                Complete social media management and content generation agentic system. Automate your entire social media workflow with AI-powered content creation, scheduling, engagement, and analytics.
              </p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Key Features</h4>
                <div className="flex flex-wrap gap-2">
                  {["AI Content Generation", "Social Media Scheduling", "Engagement Automation", "Analytics & Insights", "Multi-Platform Management"].map((feature, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-slate-700 text-xs font-medium rounded-full border border-gray-200"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  <span className="font-medium">Launch Date:</span> Q1 2026
                </div>
                <button className="bg-slate-900 text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform duration-300">
                  Get Notified
                </button>
              </div>
            </div>

            {/* XtarVA */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 group hover:scale-105 border border-gray-200">
              {/* Product Image */}
              <div className="relative mb-6 h-48 bg-gray-100 rounded-xl overflow-hidden">
                <img 
                  src="/XtarzVA.png" 
                  alt="XtarVA" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 right-4">
                  <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white text-xl">
                    <FaRobot />
                  </div>
                </div>
                <div className="absolute bottom-4 left-4">
                  <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-slate-700">
                    E-commerce AI
                  </div>
                </div>
              </div>

              <div className="flex items-center mb-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">XtarVA</h3>
                  <div className="inline-flex items-center space-x-2 bg-gray-100 text-slate-700 px-3 py-1 rounded-full text-sm font-medium">
                    <div className="w-2 h-2 bg-slate-500 rounded-full animate-pulse"></div>
                    <span>Coming Soon</span>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-6">
                E-commerce domain virtual assistant that automates all virtual assistant work. Streamline your e-commerce operations with intelligent automation, customer service, and business process optimization.
              </p>
              
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-700 mb-3">Key Features</h4>
                <div className="flex flex-wrap gap-2">
                  {["E-commerce Automation", "Customer Service AI", "Order Management", "Inventory Optimization", "Business Process Automation"].map((feature, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-slate-700 text-xs font-medium rounded-full border border-gray-200"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  <span className="font-medium">Launch Date:</span> Q1 2026
                </div>
                <button className="bg-slate-900 text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform duration-300">
                  Get Notified
                </button>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-16 text-center">
            <div className="bg-slate-900 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Stay Updated</h3>
              <p className="text-white/90 mb-6 max-w-2xl mx-auto">
                Be the first to know when our revolutionary AI products launch. Get early access and exclusive updates.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <button className="bg-white text-slate-900 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
