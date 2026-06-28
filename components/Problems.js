export default function Problems() {
  const problems = [
    {
      title: 'Law students struggling',
      description: 'Quality internships are hard to land. Academic knowledge alone rarely translates into real opportunities — or income while you study.'
    },
    {
      title: 'Junior lawyers stuck',
      description: 'Routine work, minimal learning. Years pass without developing the specialised skills that actually pay well.'
    },
    {
      title: 'No freelancing experience',
      description: 'You want to work independently but have no portfolio, no clients, and no real sense of how platforms like Upwork work.'
    },
    {
      title: 'Mastery takes years',
      description: 'Contract drafting usually takes 4–5 years of practice to learn well. Most young lawyers can\'t afford to wait that long.'
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold tracking-widest text-red-600 uppercase mb-3">
            The Problem
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Sound familiar?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-gray-200 border border-gray-200 rounded-xl overflow-hidden">
          {problems.map((problem, index) => (
            <div key={index} className="bg-white p-8">
              <div className="flex items-baseline gap-4 mb-3">
                <span className="text-2xl font-bold text-red-600 leading-none">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="text-xl font-semibold text-gray-900">
                  {problem.title}
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed pl-10">
                {problem.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
