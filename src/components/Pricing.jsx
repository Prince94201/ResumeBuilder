import { Check } from "lucide-react"

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-[#160917] py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-white mb-4 text-balance">Choose Your Plan</h1>
          <p className="text-lg text-gray-300 text-balance">Build your perfect portfolio with the right plan for you</p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Free Plan */}
          <div className="rounded-xl p-8 flex flex-col border border-white/10 bg-white/5 backdrop-blur-sm hover:border-blue-400/60 hover:shadow-xl transition-all duration-300">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Free</h2>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold text-white">$0</span>
                <span className="text-gray-400">/month</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-start gap-3 text-gray-300">
                <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>1 Portfolio</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>5 Page Sections</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Basic Templates</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Community Support</span>
              </li>
            </ul>

            <button className="w-full py-3 px-6 rounded-lg border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors duration-200 backdrop-blur-sm">Get Started</button>
          </div>

          {/* Pro Plan - Most Popular */}
          <div className="rounded-xl p-8 flex flex-col border-2 border-blue-500/70 bg-gradient-to-br from-indigo-900/40 via-purple-900/40 to-blue-900/40 backdrop-blur-md shadow-xl hover:shadow-2xl transition-all duration-300 relative">
            {/* Most Popular Badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold whitespace-nowrap shadow">Most Popular</span>
            </div>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Pro</h2>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold text-white">$9</span>
                <span className="text-gray-400">/month</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-start gap-3 text-gray-200">
                <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Unlimited Portfolios</span>
              </li>
              <li className="flex items-start gap-3 text-gray-200">
                <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Unlimited Sections</span>
              </li>
              <li className="flex items-start gap-3 text-gray-200">
                <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Premium Templates</span>
              </li>
              <li className="flex items-start gap-3 text-gray-200">
                <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Priority Support</span>
              </li>
              <li className="flex items-start gap-3 text-gray-200">
                <Check className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                <span>Custom Domain</span>
              </li>
            </ul>

            <button className="w-full py-3 px-6 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-500 transition-colors duration-200 shadow-md">Get Started</button>
          </div>

          {/* Enterprise Plan */}
          <div className="rounded-xl p-8 flex flex-col border border-white/10 bg-white/5 backdrop-blur-sm hover:border-purple-400/60 hover:shadow-xl transition-all duration-300">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">Enterprise</h2>
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold text-white">$29</span>
                <span className="text-gray-400">/month</span>
              </div>
            </div>

            <ul className="space-y-4 mb-8 flex-grow">
              <li className="flex items-start gap-3 text-gray-300">
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>Everything in Pro</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>Team Collaboration</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>Advanced Analytics</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>Dedicated Account Manager</span>
              </li>
              <li className="flex items-start gap-3 text-gray-300">
                <Check className="w-5 h-5 text-purple-400 flex-shrink-0 mt-0.5" />
                <span>Custom Integrations</span>
              </li>
            </ul>

            <button className="w-full py-3 px-6 rounded-lg border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors duration-200 backdrop-blur-sm">Contact Sales</button>
          </div>
        </div>
      </div>
    </div>
  )
}
