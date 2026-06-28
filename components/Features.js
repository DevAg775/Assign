export default function Features() {
  const features = [
    {
      title: '24+ Essential Agreements',
      description: 'NDAs, shareholders agreements, IP licensing, sale deeds, franchise agreements, and other high-demand contracts.'
    },
    {
      title: 'International Contracts',
      description: 'E-contracts and cross-border agreements that unlock global freelancing opportunities.'
    },
    {
      title: 'IP Agreements',
      description: 'Trademark, patent, and copyright licensing — specialised work that commands premium rates.'
    },
    {
      title: 'Real Estate Documents',
      description: 'Sale deeds, power of attorney, lease agreements, and property documentation.'
    },
    {
      title: 'Business Agreements',
      description: 'Joint ventures, partnerships, employment contracts, and corporate documentation.'
    },
    {
      title: 'Website Legal Documents',
      description: 'Terms & Conditions, Privacy Policies, Cookie Policies, and Return/Refund policies.'
    },
    {
      title: 'AI for Legal Work',
      description: 'A 4-hour workshop on AI research and drafting automation, plus tool access and a prompts guide.'
    },
    {
      title: 'Freelancing Mastery',
      description: 'Profile building on Upwork and Fiverr, pricing strategy, and direct project opportunities.'
    },
    {
      title: 'Negotiation Training',
      description: 'Negotiate better salaries and client rates, and make the most of your earning potential.'
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-semibold tracking-widest text-blue-700 uppercase mb-3">
            The Curriculum, In Brief
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What you'll actually be able to draft
          </h2>
          <p className="text-lg text-gray-600">
            Skills you can apply immediately — whether you're job-hunting, freelancing, or building your own practice.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {features.map((feature, index) => (
            <div key={index} className="border-t border-gray-200 pt-5">
              <span className="block text-sm font-mono text-gray-400 mb-3">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
