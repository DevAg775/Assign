export default function Solutions() {
  const solutions = [
    {
      title: 'Complete 6-month training',
      description: 'From the basics to complex contracts across 54 live sessions — international agreements, IP, real estate, and business documentation.'
    },
    {
      title: 'Build a real portfolio',
      description: 'Ten assignments with personal feedback. You leave with 24+ professionally drafted agreements ready for your freelancing profiles.'
    },
    {
      title: 'Get real opportunities',
      description: 'Direct Upwork projects shared with students, plus guidance on building winning profiles on Upwork, Fiverr, and LinkedIn from day one.'
    },
    {
      title: 'AI tools and training',
      description: 'A 4-hour AI workshop, free access to Indian Kanoon\'s Prism tool, and a 31-page prompts guide built specifically for legal work.'
    }
  ]

  return (
    <section className="section-padding bg-slate-50 border-y border-slate-200">
      <div className="container-custom">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold tracking-widest text-blue-700 uppercase mb-3">
            The Approach
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How the course closes that gap
          </h2>
          <p className="text-lg text-gray-600">
            A practical, hands-on programme designed to get you job-ready in six months — not five years.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="bg-white border border-slate-200 rounded-xl p-7 flex gap-4"
            >
              <svg className="w-6 h-6 text-blue-700 flex-shrink-0 mt-1" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {solution.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {solution.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 border-l-4 border-blue-700 bg-white pl-6 pr-6 py-5 rounded-r-lg">
          <p className="text-gray-800">
            <span className="font-semibold">Plus:</span> bi-monthly career coaching, networking sessions, and exclusive job opportunities shared with students.
          </p>
        </div>
      </div>
    </section>
  )
}
