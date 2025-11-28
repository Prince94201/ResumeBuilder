export default function TestimonialsSection() {
    const testimonials = [
      {
        name: "Sarah Chen",
        role: "Freelance Designer",
        initials: "SC",
        rating: 5,
        text: "The templates are absolutely stunning! I was able to create a professional portfolio in minutes. The design quality is top-notch and my clients have been super impressed.",
      },
      {
        name: "Marcus Rodriguez",
        role: "Full-Stack Developer",
        initials: "MR",
        rating: 5,
        text: "Lightning fast performance! The sites load incredibly quickly and the code is clean. As a developer, I appreciate the attention to optimization and best practices.",
      },
      {
        name: "Emily Thompson",
        role: "Content Creator",
        initials: "ET",
        rating: 5,
        text: "So easy to use! I'm not tech-savvy at all, but I was able to build my portfolio without any hassle. The intuitive interface made the whole process enjoyable.",
      },
    ]
  
    return (
      <section className="bg-[#160917] py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-white mb-14">What Our Users Say</h2>
  
          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="rounded-xl p-6 border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-300 hover:border-blue-400/60 hover:shadow-xl hover:-translate-y-1"
              >
                {/* Avatar with Initials */}
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg shadow-md">
                    {testimonial.initials}
                  </div>
                  <div className="ml-4">
                    <h3 className="font-semibold text-white">{testimonial.name}</h3>
                    <p className="text-sm text-gray-300">{testimonial.role}</p>
                  </div>
                </div>
  
                {/* Star Rating */}
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                    </svg>
                  ))}
                </div>
  
                {/* Testimonial Text */}
                <p className="text-gray-300 leading-relaxed">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }
