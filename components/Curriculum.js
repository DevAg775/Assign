export default function Curriculum() {
  const months = [
    {
      period: 'Months 1–2',
      title: 'Foundation building',
      items: [
        '25 recorded lectures on essential clauses and contract fundamentals',
        '4 live interactive sessions per month',
        'Draft and review a complete sale deed independently',
        'Master the building blocks of every agreement'
      ]
    },
    {
      period: 'Months 3–6',
      title: 'International & e-contracts',
      items: [
        'Cross-border agreements and jurisdiction clauses',
        'Digital contract considerations',
        'International payment terms and dispute resolution'
      ]
    },
    {
      period: 'Months 3–6',
      title: 'Intellectual property',
      items: [
        'Trademark licensing agreements',
        'Patent and copyright transfers',
        'IP protection strategies',
        'Royalty and licensing structures'
      ]
    },
    {
      period: 'Months 3–6',
      title: 'Real estate documentation',
      items: [
        'Sale deeds and conveyancing',
        'Lease and rental agreements',
        'Power of attorney documents',
        'Franchise and property agreements'
      ]
    },
    {
      period: 'Months 3–6',
      title: 'Business agreements',
      items: [
        'NDAs and confidentiality agreements',
        'Shareholders and partnership agreements',
        'Joint venture documentation',
        'Employment and service contracts'
      ]
    },
    {
      period: 'Months 3–6',
      title: 'Website & digital',
      items: [
        'Terms & Conditions for websites',
        'Privacy policies and GDPR compliance',
        'Cookie policies',
        'Return, refund, and shipping policies'
      ]
    }
  ]

  return (
    <section id="curriculum" className="section-padding bg-slate-50 border-y border-slate-200">
      <div className="container-custom">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-semibold tracking-widest text-blue-700 uppercase mb-3">
            The Curriculum
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Six months, mapped out
          </h2>
          <p className="text-lg text-gray-600">
            Months one and two build your foundation. From month three, each block adds a specialisation — 7–8 live sessions a month.
          </p>
        </div>

        <div className="max-w-4xl">
          {months.map((month, index) => (
            <div
              key={index}
              className="grid md:grid-cols-12 gap-6 py-8 border-t border-slate-200"
            >
              <div className="md:col-span-4">
                <span className="text-sm font-mono text-slate-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-xs font-semibold tracking-wide text-blue-700 uppercase mt-2 mb-1">
                  {month.period}
                </p>
                <h3 className="text-xl font-semibold text-gray-900">
                  {month.title}
                </h3>
              </div>

              <ul className="md:col-span-8 space-y-2.5">
                {month.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-600">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-slate-300 flex-shrink-0"></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-4xl border-t border-slate-200 pt-8 mt-2">
          <p className="text-lg text-gray-900">
            <span className="font-semibold">Everything included:</span> 800 pages of reading, 32+ hours of recorded lectures, and 85 hours of live training.
          </p>
        </div>
      </div>
    </section>
  )
}
