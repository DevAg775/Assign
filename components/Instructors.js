export default function Instructors() {
  const instructors = [
    {
      name: 'Shashank Sardesai',
      title: 'Independent Litigator & Company Secretary',
      subtitle: 'Co-founder, EverTrust Legal'
    },
    {
      name: 'Akanksha Mishra',
      title: 'Head of Lawctopus Law School',
      subtitle: '96.5/100 Rating • Independent Litigator'
    },
    {
      name: 'Pranjal Doshi',
      title: 'Cambridge LLM Graduate',
      subtitle: 'Associate at Walker Morris LLP (UK)'
    },
    {
      name: 'Arunima Jha',
      title: 'Head Legal Counsel',
      subtitle: 'Omnicom Media Group • 10+ Years'
    },
    {
      name: 'Anup Menon V',
      title: 'Top-Rated Upwork Freelancer',
      subtitle: 'Corporate Law Specialist'
    },
    {
      name: 'H.B. Keshava',
      title: 'Managing Attorney',
      subtitle: 'IPR Specialist'
    },
    {
      name: 'Tanuj Kalia',
      title: 'CEO, Lawctopus',
      subtitle: 'Author: "Law as a Career"'
    },
    {
      name: 'Expert Faculty',
      title: 'NLSIU Research Associates',
      subtitle: 'Senior Associates • Top Firms'
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-2xl mb-14">
          <p className="text-sm font-semibold tracking-widest text-blue-700 uppercase mb-3">
            The Faculty
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Taught by practising lawyers
          </h2>
          <p className="text-lg text-gray-600">
            Litigators, in-house counsel, and top-rated freelancers — people who draft these contracts for a living.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-slate-200 border border-slate-200 rounded-xl overflow-hidden">
          {instructors.map((instructor, index) => (
            <div
              key={index}
              className="bg-white p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {instructor.name}
              </h3>
              <p className="text-sm text-blue-700 font-medium mb-1">
                {instructor.title}
              </p>
              <p className="text-xs text-gray-500">
                {instructor.subtitle}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-gray-600">
          Plus guest sessions with legal-tech experts and successful practitioners.
        </p>
      </div>
    </section>
  )
}
