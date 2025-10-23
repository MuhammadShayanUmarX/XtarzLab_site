import React from 'react'
import { FaStar, FaLinkedin } from 'react-icons/fa'

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Azeem Mansoor",
      role: "Client",
      image: "/azeem.png",
      content: "XtarzLab Founder Shayan is a skilled and highly experienced Machine Learning engineer. We have collaborated extensively on thyroid detection using deep learning techniques, achieving high accuracy and promising results in early diagnosis.",
      rating: 5,
      linkedin: "https://www.linkedin.com/in/azeem-mansoor-b8b78918b/"
    },
    {
      id: 2,
      name: "Muhammad Idrees",
      role: "IT Consultant",
      image: "/muhammad-idrees.png",
      content: "I am highly satisfied with Sir Muhammad Shayan Umar's teaching. I am currently enrolled in his Data Science, Machine Learning, and Deep Learning classes, and I truly appreciate his teaching style. His method of instruction is excellent, and I am genuinely pleased with the way he delivers complex concepts in a clear and engaging manner.",
      rating: 5,
      linkedin: "https://www.linkedin.com/in/muhammad-idrees-287209247/"
    },
    {
      id: 3,
      name: "Noman Raheel",
      role: "Resume Writing & LinkedIn Optimization",
      image: "/noman-raheel.jpeg",
      content: "I am extremely satisfied with the Founder and CEO of XtarzLab and their entire team. Their services are highly professional, and the quality of their work has exceeded my expectations. Communication throughout the process was clear, timely, and respectful. I truly appreciate their dedication, creativity, and commitment to delivering excellent results. I highly recommend XtarzLab to anyone seeking reliable and professional service.",
      rating: 5,
      linkedin: "https://www.linkedin.com/in/noman-raheel-48a221390/"
    }
  ]

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full font-semibold text-sm mb-4">
            Client Reviews
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied clients have to say about working with XtarzLab.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Rating Stars */}
              <div className="flex items-center mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <FaStar key={i} className="text-yellow-400 text-xl" />
                ))}
              </div>

              {/* Testimonial Content */}
              <blockquote className="text-lg text-gray-700 leading-relaxed mb-8 italic">
                "{testimonial.content}"
              </blockquote>

              {/* Client Info */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 rounded-full overflow-hidden">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-gray-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-600">
                      {testimonial.role}
                    </p>
                  </div>
                </div>

                {/* LinkedIn Link */}
                {testimonial.linkedin && (
                  <a
                    href={testimonial.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 transition-colors duration-300"
                  >
                    <FaLinkedin className="text-2xl" />
                    <span className="font-medium">LinkedIn</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-lg text-gray-600 mb-6">
            Ready to join our satisfied clients?
          </p>
          <a
            href="/contact"
            className="inline-flex items-center px-8 py-4 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-700 transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Start Your Project Today
          </a>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
