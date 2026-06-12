"use client"

import { useState } from "react"
import Link from "next/link"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navLinks = [
    { name: "about", href: "#about" },
    { name: "experience", href: "#experience" },
    { name: "projects", href: "#projects" },
    { name: "skills", href: "#skills" },
    { name: "contact", href: "#contact" },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-100 flex items-center justify-between px-8 py-4 bg-black/85 backdrop-blur-md border-b border-cyan-500/20">
      <div className="font-mono text-cyan-400 text-lg font-bold">&gt; raksha.r</div>
      
      <ul className="hidden md:flex gap-8 list-none">
        {navLinks.map((link) => (
          <li key={link.name}>
            <Link href={link.href} className="font-mono text-sm text-gray-400 hover:text-cyan-400 transition-colors">
              {link.name}
            </Link>
          </li>
        ))}
      </ul>

      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden text-white text-2xl"
        aria-label="Menu"
      >
        ☰
      </button>

      {mobileMenuOpen && (
        <div className="absolute top-16 left-0 right-0 bg-gray-900 border-b border-cyan-500/20 flex flex-col px-8 py-4 gap-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="font-mono text-sm text-gray-400 hover:text-cyan-400"
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
