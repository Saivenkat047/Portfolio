import React from 'react'

import { motion } from 'framer-motion'

export default function Hero({ name, title, location, links }: { name: string; title: string; location: string; links: string[] }) {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-16 pb-10">
      <motion.h1 initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{duration:0.5}}
        className="text-4xl md:text-6xl font-bold tracking-tight">
        {name}
      </motion.h1>
      <p className="mt-3 text-lg text-zinc-300">{title} • {location}</p>
      <div className="mt-5 flex gap-4 text-sm">
        {links.map((l,i) => (
          <a key={i} href={l} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:opacity-80">{new URL(l).host}</a>
        ))}
      </div>
    </div>
  )
}
