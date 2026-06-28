export default function Testimonials() {
  const proof = [
    { number: '93.2', unit: '/100', label: 'Average rating across all Lawctopus courses', note: 'Based on 1,000+ student reviews' },
    { number: '96.5', unit: '/100', label: 'Rating for our contract drafting courses', note: 'From 1,500+ students who took the drafting track' },
  ]

  const figures = [
    ['20,000+', 'Students trained'],
    ['1,500+', 'Contract drafting alumni'],
    ['10+', 'Years running'],
  ]

  return (
    <section className="section-padding bg-slate-50 border-t border-slate-200">
      <div className="container-custom">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold tracking-widest text-blue-700 uppercase mb-3">
            The Track Record
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Built on 20,000+ learners
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          {proof.map((p, i) => (
            <div key={i} className="bg-white border border-slate-200 rounded-xl p-8">
              <div className="flex items-baseline gap-1 mb-3">
                <span className="text-5xl font-bold text-slate-900 tracking-tight">{p.number}</span>
                <span className="text-2xl font-semibold text-slate-400">{p.unit}</span>
              </div>
              <p className="text-gray-900 font-medium">{p.label}</p>
              <p className="text-sm text-gray-500 mt-1">{p.note}</p>
            </div>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200 grid sm:grid-cols-3">
          {figures.map(([num, label]) => (
            <div key={label} className="p-8">
              <div className="text-3xl font-bold text-slate-900 mb-1">{num}</div>
              <div className="text-gray-600">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
