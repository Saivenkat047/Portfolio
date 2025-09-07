import { Menu, Moon, Sun } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('theme') as any) || 'dark')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const links = [
    { href: '#about', label: 'About' },
    { href: '#skills', label: 'Skills' },
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#contact', label: 'Contact' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur bg-zinc-950/60 border-b border-zinc-900">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="font-bold">SVSP</a>
        <nav className="hidden md:flex gap-6 text-sm">
          {links.map(l => (
            <a key={l.href} className="hover:opacity-80" href={l.href}>{l.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <button
            aria-label="toggle theme"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-1 rounded hover:bg-zinc-800"
          >
            {theme === 'dark'
              ? <Sun size={18} className="text-yellow-400" />
              : <Moon size={18} className="text-zinc-800" />}
          </button>
          <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="open menu">
            <Menu size={20} className="text-zinc-200" />
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden px-6 pb-4">
          <div className="flex flex-col gap-3">
            {links.map(l => (
              <a key={l.href} className="py-2 border-b border-zinc-800" href={l.href} onClick={() => setOpen(false)}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
