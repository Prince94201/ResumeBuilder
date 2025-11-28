export default function Features() {
    return (
      <main className="min-h-screen bg-[#160917] py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Everything You Need to Build Your Portfolio</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Professional portfolio websites made simple. No coding required.
            </p>
          </div>
  
          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* Feature 1: Beautiful Templates */}
            <div className="group p-8 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-blue-400 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 mb-6 rounded-lg bg-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/40 transition-colors duration-300">
                <svg
                  className="w-7 h-7 text-blue-300 group-hover:text-white transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Beautiful Templates</h3>
              <p className="text-gray-300 leading-relaxed">Pre-designed layouts for every profession</p>
            </div>
  
            {/* Feature 2: Lightning Fast */}
            <div className="group p-8 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-purple-400 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 mb-6 rounded-lg bg-purple-500/20 flex items-center justify-center group-hover:bg-purple-500/40 transition-colors duration-300">
                <svg
                  className="w-7 h-7 text-purple-300 group-hover:text-white transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Lightning Fast</h3>
              <p className="text-gray-300 leading-relaxed">Load in under 2 seconds guaranteed</p>
            </div>
  
            {/* Feature 3: Mobile Responsive */}
            <div className="group p-8 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-green-400 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 mb-6 rounded-lg bg-green-500/20 flex items-center justify-center group-hover:bg-green-500/40 transition-colors duration-300">
                <svg
                  className="w-7 h-7 text-green-300 group-hover:text-white transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Mobile Responsive</h3>
              <p className="text-gray-300 leading-relaxed">Perfect on any device automatically</p>
            </div>
  
            {/* Feature 4: Easy Customization */}
            <div className="group p-8 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm hover:border-orange-400 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 mb-6 rounded-lg bg-orange-500/20 flex items-center justify-center group-hover:bg-orange-500/40 transition-colors duration-300">
                <svg
                  className="w-7 h-7 text-orange-300 group-hover:text-white transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">Easy Customization</h3>
              <p className="text-gray-300 leading-relaxed">Drag and drop editor, no code needed</p>
            </div>
          </div>
        </div>
      </main>
    )
  }
