import FloatingLines from "./FloatingLines";

export default function Hero() {
    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
        {/* Gradient Background */}
        <div className="absolute inset-0 opacity-70" >
        <FloatingLines 
            enabledWaves={['top', 'middle', 'bottom']}
            // Array - specify line count per wave; Number - same count for all waves
            lineCount={[8, 8, 8]}
            // Array - specify line distance per wave; Number - same distance for all waves
            lineDistance={[10, 10, 10]}
            bendRadius={5.0}
            bendStrength={-2}
            interactive={true}
            parallax={true}
          />
        </div>
        
        {/* Content Container */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
            <span className="text-sm font-medium text-white">✨ No coding required</span>
          </div>
          
          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white">
            <span className="bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
              Showcase Your Work,
            </span>
            <br />
            Land Your Dream Job
          </h1>
          
          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-gray-200 mb-12 max-w-3xl mx-auto">
            Create stunning portfolio websites in minutes. Perfect for designers, developers, and creators. No coding required.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition shadow-lg">
              Get Started Free
              <span>→</span>
            </button>
            
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white font-semibold rounded-lg hover:bg-white/20 transition backdrop-blur-sm border border-white/20">
              View Examples
            </button>
          </div>
          
          {/* Social Proof */}
          <div className="mt-16 flex flex-col sm:flex-row gap-6 justify-center items-center text-white/90">
            <div className="flex -space-x-2">
              <div className="w-10 h-10 rounded-full bg-blue-400 border-2 border-white" />
              <div className="w-10 h-10 rounded-full bg-purple-400 border-2 border-white" />
              <div className="w-10 h-10 rounded-full bg-pink-400 border-2 border-white" />
              <div className="w-10 h-10 rounded-full bg-indigo-400 border-2 border-white" />
            </div>
            <span className="text-sm font-medium">10,000+ portfolios created</span>
            <span className="hidden sm:block">•</span>
            <span className="text-sm font-medium">⭐ 4.9/5 from 2,000+ reviews</span>
          </div>
        </div>
      </section>
    )
  }