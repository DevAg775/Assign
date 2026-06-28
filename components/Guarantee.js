export default function Guarantee() {
  return (
    <section className="section-padding bg-emerald-800 text-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center">
          <svg className="w-14 h-14 mx-auto mb-6 text-emerald-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 5.25-4.5 8.25-8.69 9.45a1.2 1.2 0 01-.62 0C7.5 20.25 3 17.25 3 12V6.3a1.2 1.2 0 01.77-1.12l8.25-3.1a1.2 1.2 0 01.86 0l8.25 3.1A1.2 1.2 0 0121 6.3V12z" />
          </svg>

          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            A 100% money-back guarantee
          </h2>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <p className="text-xl leading-relaxed mb-6">
              We're so confident in the value you'll get that we offer a complete refund if you're not satisfied.
            </p>

            <div className="bg-white/10 rounded-xl p-6 text-left space-y-3">
              <h3 className="font-semibold text-lg mb-3">To qualify, simply:</h3>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>Attend 66%+ of live classes with video on</span>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>Submit all assignments with passing grades</span>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-green-300 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                </svg>
                <span>Complete the course sincerely</span>
              </div>
            </div>

            <p className="text-sm mt-6 opacity-90">
              Request your full refund within 10 days of course completion. No questions asked.
            </p>
          </div>

          <p className="text-lg mt-8">
            Your success is our priority. We want you to feel completely secure in your investment.
          </p>
        </div>
      </div>
    </section>
  )
}
