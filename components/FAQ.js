import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const faqs = [
    {
      question: 'Who is this course for?',
      answer: 'This course is designed for law students, young lawyers (0-4 years experience), academicians, legal professionals seeking additional income, and anyone interested in legal freelancing. Whether you\'re looking to build specialized skills, earn extra income, or launch a freelancing career, this program will help you get there.'
    },
    {
      question: 'Do I need prior drafting experience?',
      answer: 'Not at all. The course starts with foundational concepts in the first two months, making it accessible to complete beginners. At the same time, the advanced modules in months 3-6 provide significant value even if you have some drafting experience.'
    },
    {
      question: 'How much time commitment is required?',
      answer: 'Plan for 8-10 hours per week. This includes 54 live sessions over 6 months (4 sessions in the first 2 months, then 7-8 per month), plus time for recorded lectures, reading materials, and assignments. The course is designed to fit alongside your studies or work.'
    },
    {
      question: 'Will I really get freelancing opportunities?',
      answer: 'Yes! We share direct Upwork opportunities with students, teach you how to build winning profiles on Upwork and Fiverr, and provide 4 specialized freelancing sessions with top-rated practitioners. You\'ll also have access to exclusive WhatsApp groups where internship and job opportunities are posted.'
    },
    {
      question: 'What if I miss a live session?',
      answer: 'All live sessions are recorded and made available with lifetime access. However, we encourage attending live for maximum interaction, real-time doubt clearing, and networking with peers and instructors.'
    },
    {
      question: 'How does the money-back guarantee work?',
      answer: 'If you attend 66%+ of live classes with video on, submit all assignments with passing grades, complete the course sincerely, and still aren\'t satisfied, you can request a 100% refund within 10 days of course completion. We stand behind the quality of our training.'
    },
    {
      question: 'What\'s included in the AI training?',
      answer: 'You get a 4-hour AI workshop covering legal research, drafting automation, and ethical considerations. Plus, 1-month free access to Indian Kanoon\'s Prism AI tool and a comprehensive 31-page AI Prompts eBook designed specifically for lawyers. Regular live sessions with Indian Kanoon and Jurisphere are also included.'
    },
    {
      question: 'Will I receive a certificate?',
      answer: 'Yes! All participants who complete the course receive a completion certificate. Top performers also receive an additional merit certificate recognizing their excellence.'
    },
    {
      question: 'Can I access the materials after the course ends?',
      answer: 'Absolutely. You get lifetime access to all recorded lectures, reading materials, templates, and resources. You can revisit any content anytime you need a refresher.'
    },
    {
      question: 'How is this different from learning on the job?',
      answer: 'Most junior lawyers take 4-5 years to master contract drafting through on-the-job learning. This course condenses that knowledge into 6 months of focused training with expert guidance, personalized feedback on 10 assignments, and exposure to 24+ different types of agreements. You\'ll also build a portfolio and learn freelancing skills that traditional employment rarely teaches.'
    }
  ]

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Common Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know before enrolling
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl border border-gray-200 overflow-hidden hover:border-blue-300 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-gray-100 transition-colors"
              >
                <span className="font-semibold text-gray-900 text-lg">
                  {faq.question}
                </span>
                <svg
                  className={`w-6 h-6 text-blue-600 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-700 leading-relaxed">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
