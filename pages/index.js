import Head from 'next/head'
import Hero from '../components/Hero'
import Stats from '../components/Stats'
import Problems from '../components/Problems'
import Solutions from '../components/Solutions'
import Features from '../components/Features'
import Curriculum from '../components/Curriculum'
import Instructors from '../components/Instructors'
import Guarantee from '../components/Guarantee'
import Testimonials from '../components/Testimonials'
import FAQ from '../components/FAQ'
import CTA from '../components/CTA'
import Contact from '../components/Contact'

export default function Home() {
  return (
    <>
      <Head>
        <title>Master Contract Drafting & Freelancing | Lawctopus Law School</title>
        <meta name="description" content="6-month expert course on contract drafting and freelancing. Learn 24+ agreements, AI tools, and launch your legal career." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="min-h-screen">
        <Hero />
        <Stats />
        <Problems />
        <Solutions />
        <Features />
        <Curriculum />
        <Instructors />
        <Guarantee />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>
    </>
  )
}
