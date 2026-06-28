export default function CTA() {
  return (
    <section className="section-padding bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white">
      <div className="container-custom">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Legal Career?
          </h2>

          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            Join 20,000+ successful alumni. Master the skills that typically take 4-5 years to learn in practice — in just 6 months.
          </p>

          {/* Price Box */}
          <div className="inline-block bg-white text-gray-900 rounded-2xl shadow-2xl p-8 mb-8">
            <div className="text-sm text-gray-600 uppercase font-semibold mb-2">Limited Time Offer</div>
            <div className="flex items-center justify-center gap-4 mb-3">
              <span className="text-2xl text-gray-400 line-through">₹60,000</span>
              <span className="text-5xl md:text-6xl font-bold text-red-600">₹24,999</span>
            </div>
            <p className="text-green-600 font-semibold text-lg">
              Save ₹35,001 • That's 58% off
            </p>
          </div>

          {/* Benefits List */}
          <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-10 text-left">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3">
              <svg className="w-6 h-6 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span>54 Live Sessions</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3">
              <svg className="w-6 h-6 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span>24+ Agreements Portfolio</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3">
              <svg className="w-6 h-6 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span>AI Tools & Training</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-sm rounded-lg px-4 py-3">
              <svg className="w-6 h-6 text-green-400 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
              </svg>
              <span>100% Money-Back Guarantee</span>
            </div>
          </div>

          {/* CTA Button */}
          <a
            href="https://www.lawctopus.com/expert-level-mastering-contract-drafting-freelancing/"
            className="inline-block bg-red-600 hover:bg-red-700 text-white font-bold text-xl px-12 py-5 rounded-xl shadow-2xl transition-all duration-200 hover:shadow-red-500/50 hover:-translate-y-1"
          >
            Enroll Now • Secure Your Spot
          </a>

          <div className="mt-6 space-y-2">
            <p className="text-blue-200 text-sm">
              Course starts July 1, 2026
            </p>
            <p className="text-blue-200 text-sm">
              Limited seats available • Early enrollment recommended
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
