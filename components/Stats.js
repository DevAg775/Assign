export default function Stats() {
  const stats = [
    { number: '20,000+', label: 'Students trained' },
    { number: '96.5', label: 'Average rating / 100' },
    { number: '85+', label: 'Hours of live training' },
    { number: '800', label: 'Pages of study material' },
  ]

  return (
    <section className="bg-white border-b border-slate-200">
      <div className="container-custom px-4 md:px-6 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-10 gap-y-8">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-3xl md:text-4xl font-bold text-slate-900 mb-1 tracking-tight">
                {stat.number}
              </div>
              <div className="text-sm text-slate-500">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
