import React from 'react'
import { FaArrowRight, FaCalendar, FaClock } from 'react-icons/fa'
import { useData } from '../context/DataContext'

const Blogs = () => {
  const { blogs: adminBlogs } = useData();
  
  // Always use static blogs with correct Medium links
  const publishedAdminBlogs = adminBlogs.filter(blog => blog.published);
  const staticBlogs = [
    {
      title: "Atlas Browser Launched by OpenAI - A Revolution in AI-Powered Browsing",
      excerpt: "The digital world just took a massive leap forward with the launch of Atlas Browser by OpenAI. Designed to transform the way people interact with the internet, Atlas isn't just another browser; it's an AI-powered gateway to an intelligent web experience.",
      date: "October 23, 2025",
      readTime: "8 min read",
      category: "AI & Technology",
      image: "atlas",
      link: "https://medium.com/@shayanumarmuhammad/atlas-browser-launched-by-openai-a-revolution-in-ai-powered-browsing-caa37687c1a7"
    },
    {
      title: "The Future of Freelancing: Trends to Watch in 2024",
      excerpt: "The freelance landscape is constantly evolving, driven by technological advancements, shifting market demands, and changing work habits. As we move into 2024, several trends are emerging that will significantly impact the way freelancers work and the services they offer.",
      date: "August 27, 2025",
      readTime: "6 min read",
      category: "Business & Freelancing",
      image: "future_of_freelancing",
      link: "https://medium.com/@shayanumarmuhammad/the-future-of-freelancing-d0271e70c6a3"
    },
    {
      title: "Data Analytics: Six Common Problem Types",
      excerpt: "Data analytics is so much more than just plugging information into a platform to find insights. It is about solving problems. To get to the root of these problems and find practical solutions, there are lots of opportunities for creative thinking. No matter the problem, the first and most important step is understanding it.",
      date: "February 24, 2024",
      readTime: "5 min read",
      category: "Data Analytics",
      image: "things_in_data_analytics",
      link: "https://medium.com/@shayanumarmuhammad/data-analytics-six-common-problem-types-4bcb887d088b"
    }
  ];
  
  // Always use static blogs with correct Medium links for now
  // TODO: Add link field to admin blogs in database
  const blogs = staticBlogs;
  
  // Debug: Log blog links to console (remove in production)
  // console.log('Blog links:', blogs.map(blog => ({ title: blog.title, link: blog.link })));

  const gradients = {
    'atlas': 'bg-primary-600',
    'future_of_freelancing': 'bg-primary-700',
    'things_in_data_analytics': 'bg-primary-500'
  }

  return (
    <section id="blogs" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-600 mb-4">
            Blogs
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Get the latest news, tips, and analysis to stay ahead in the digital landscape
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogs.map((blog, index) => {
            const imagePath = blog.image?.startsWith('/') ? blog.image : `/article_images/${blog.image}.png`;
            return (
            <article
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer"
              onClick={() => {
                if (blog.link) {
                  window.open(blog.link, '_blank', 'noopener,noreferrer');
                }
              }}
            >
              {/* Image */}
              <div className="h-48 overflow-hidden group-hover:scale-105 transition-transform duration-300 relative">
                <img 
                  src={imagePath}
                  alt={blog.title}
                  className="w-full h-full object-cover object-center"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                <div className={`w-full h-full bg-gradient-to-br ${gradients[blog.image] || 'bg-primary-600'} flex items-center justify-center text-white text-center p-6 absolute inset-0`} style={{display: 'none'}}>
                  <div>
                    <div className="text-2xl font-bold mb-2">{blog.title}</div>
                    <div className="text-sm opacity-90">{blog.category}</div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                  <span className="flex items-center space-x-1">
                    <FaCalendar className="text-primary-600" />
                    <span>{blog.publishDate || blog.date}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <FaClock className="text-primary-600" />
                    <span>{blog.readTime}</span>
                  </span>
                </div>

                <h3 className="text-xl font-bold text-primary-600 mb-3 group-hover:text-primary-700 transition-colors">
                  {blog.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {blog.excerpt}
                </p>

                <a 
                  href={blog.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center space-x-2 text-primary-600 font-semibold group-hover:space-x-3 transition-all hover:text-primary-700"
                >
                  <span>Read More</span>
                  <FaArrowRight className="text-sm" />
                </a>
              </div>
            </article>
            );
          })}
        </div>

        {/* Explore Button */}
        <div className="text-center">
          <button className="bg-primary-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300 hover:scale-105">
            Explore All Articles
          </button>
        </div>
      </div>
    </section>
  )
}

export default Blogs

