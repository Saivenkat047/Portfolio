import React from 'react'
import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Section from './components/Section'
import SkillPill from './components/SkillPill'
import ExperienceCard from './components/ExperienceCard'
import ProjectCard from './components/ProjectCard'
import Footer from './components/Footer'
import { fallback } from './data/fallback'

export default function App() {
  const [data, setData] = useState<any>(fallback)

  useEffect(() => {
    fetch('http://localhost:8080/api/profile')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setData)
      .catch(() => setData(fallback))
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-950 via-zinc-950 to-zinc-900 text-zinc-50">
      <Header />
      <main>
        <Hero name={data.name} title={data.title} location={data.location} links={data.links} />

        <Section id="about" title="About">
          <p className="max-w-3xl py-4 text-zinc-300 leading-relaxed">{data.summary}</p>
          <a
  href="/Sai_Venkat_1y.pdf"
  download
  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 border border-zinc-600 text-sm"
>
  Download Resume
</a>
        </Section>

        <Section id="skills" title="Skills">
          <div className="space-y-6">
            {data.skills.map((s: any, i: number) => (
              <div key={i}>
                <h3 className="text-lg font-medium mb-2">{s.category}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((it: string, j: number) => <SkillPill key={j} text={it} />)}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="experience" title="Experience">
          <div className="grid md:grid-cols-2 gap-6">
            {data.experience.map((e: any, i: number) => <ExperienceCard key={i} e={e} />)}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid md:grid-cols-2 gap-6">
            {data.projects.map((p: any, i: number) => <ProjectCard key={i} p={p} />)}
          </div>
        </Section>

        <Section id="contact" title="Contact">
          <div className="space-y-2 text-zinc-300">
            <div>Email: <a className="underline" href={`mailto:${data.email}`}>{data.email}</a></div>
            <div>Phone: <a className="underline" href={`tel:${data.phone}`}>{data.phone}</a></div>
            <div>Location: {data.location}</div>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  )
}
