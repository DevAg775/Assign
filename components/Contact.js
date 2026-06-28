export default function Contact() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="section-padding">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Help / Contact */}
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Still have questions?
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed max-w-md">
                Book a free counselling call and our team will walk you through
                the curriculum, fees, and whether this course is the right fit
                for where you are in your career.
              </p>

              <div className="space-y-4">
                <a
                  href="mailto:courses@lawctopus.com"
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  courses@lawctopus.com
                </a>
                <a
                  href="tel:+919214883452"
                  className="flex items-center gap-3 hover:text-white transition-colors"
                >
                  <svg className="w-5 h-5 text-blue-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +91 92148 83452
                </a>
              </div>
            </div>

            {/* Brand / Links */}
            <div className="md:text-right">
              <h3 className="text-xl font-bold text-white mb-2">
                Lawctopus Law School
              </h3>
              <p className="text-gray-400 mb-6">
                Practical legal education since 2013.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 md:justify-end text-sm">
                <a href="#" className="hover:text-white transition-colors">Course Details</a>
                <a href="#" className="hover:text-white transition-colors">Refund Policy</a>
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms</a>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-gray-500 flex flex-col sm:flex-row justify-between gap-4">
            <p>© 2026 Lawctopus. All rights reserved.</p>
            <p>Designed for aspiring contract drafters and legal freelancers.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
