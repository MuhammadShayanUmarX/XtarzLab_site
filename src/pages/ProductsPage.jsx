import React from 'react';

const ProductsPage = () => {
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
          <div className="inline-block px-6 py-3 bg-primary-600/20 border border-primary-400/30 rounded-full text-primary-300 font-semibold mb-8">
            
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
            Revolutionary
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-200">
              AI Products
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto mb-12 leading-relaxed">
            We're building the next generation of AI-powered products that will transform how businesses operate, 
            make decisions, and deliver value to their customers.
          </p>
          
          {/* Coming Soon Badge */}
          <div className="inline-flex items-center space-x-3 bg-gradient-to-r from-primary-600 to-primary-400 px-8 py-4 rounded-full text-white font-bold text-lg shadow-2xl">
            <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            <span>Launching Soon</span>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-primary-600 to-primary-400 rounded-3xl p-16 text-white">
              
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Revolutionary AI Products
              </h2>
              <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                We're developing cutting-edge AI products that will revolutionize how businesses operate, 
                make decisions, and deliver value to their customers.
              </p>
              <div className="inline-flex items-center space-x-3 bg-white/20 px-8 py-4 rounded-full text-white font-bold text-lg">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <span>Launching Soon</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductsPage;
