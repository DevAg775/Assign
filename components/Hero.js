export default function Hero() {
  return (
    <section className="bg-slate-900 text-white">
      <div className="container-custom section-padding">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: copy */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-sm font-medium text-blue-300 mb-6">
              <span className="w-1.5 h-1.5 bg-blue-300 rounded-full"></span>
              Next cohort begins July 1, 2026
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6">
              Master contract drafting and launch your freelancing career
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed max-w-xl">
              A six-month, expert-led programme for law students and young lawyers — learning what usually takes four or five years of practice.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <a
                href="https://www.lawctopus.com/expert-level-mastering-contract-drafting-freelancing/"
                className="inline-flex justify-center bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
              >
                Enroll now
              </a>
              <a
                href="#curriculum"
                className="inline-flex justify-center border border-slate-600 hover:border-slate-400 text-white font-semibold px-8 py-4 rounded-lg transition-colors"
              >
                View curriculum
              </a>
            </div>

            <p className="text-slate-400 text-sm">
              100% money-back guarantee · Lifetime access to all materials
            </p>
          </div>

          {/* Right: offer card */}
          <div className="lg:col-span-5">
            <div className="bg-white text-slate-900 rounded-2xl p-8 shadow-xl">
              <p className="text-sm font-semibold tracking-widest text-slate-500 uppercase mb-4">
                Programme at a glance
              </p>

              <div className="flex items-end gap-3 mb-1">
                <span className="text-5xl font-bold">₹24,999</span>
                <span className="text-xl text-slate-400 line-through mb-1">₹60,000</span>
              </div>
              <p className="text-blue-700 font-semibold mb-6">Save ₹35,001 — limited-time price</p>

              <dl className="space-y-3 border-t border-slate-200 pt-6">
                {[
                  ['Duration', '6 months'],
                  ['Live sessions', '54 sessions'],
                  ['Agreements drafted', '24+'],
                  ['AI training', 'Included'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between text-sm">
                    <dt className="text-slate-500">{k}</dt>
                    <dd className="font-semibold text-slate-900">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
