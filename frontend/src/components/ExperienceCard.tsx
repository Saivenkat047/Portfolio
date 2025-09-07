import React from 'react'

export default function ExperienceCard({ e }: { e: any }) {
  return (
    <div className="p-5 rounded-2xl bg-zinc-900/60 border border-zinc-800">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">{e.title} – {e.company}</h3>
        <span className="text-sm text-zinc-400">{e.start} – {e.end}</span>
      </div>
      <p className="text-sm text-zinc-400">{e.location}</p>
      <ul className="mt-3 list-disc list-inside space-y-1 text-sm">
        {e.bullets.map((b: string, i: number) => <li key={i}>{b}</li>)}
      </ul>
    </div>
  )
}
