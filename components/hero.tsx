"use client"

import { useEffect, useState } from "react"
import { ParticleBackground } from "@/components/particle-background"

export function Hero() {
  const [displayText, setDisplayText] = useState("")
  const phrases = [
    "Software Engineer",
    "AI Systems Builder",
    "Backend Engineer",
    "RAG Pipeline Developer",
    "Hackathon Winner 🏆",
  ]
  
  const [phraseIdx, setPhraseIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      const current = phrases[phraseIdx]
      
      if (deleting) {
        if (charIdx > 0) {
          setDisplayText(current.slice(0, charIdx - 1))
          setCharIdx(charIdx - 1)
        } else {
          setDeleting(false)
          setPhraseIdx((phraseIdx + 1) % phrases.length)
        }
      } else {
        if (charIdx < current.length) {
          setDisplayText(current.slice(0, charIdx + 1))
          setCharIdx(charIdx + 1)
        } else {
          setDeleting(true)
        }
      }
    }, deleting ? 60 : 90)

    return () => clearTimeout(timer)
  }, [charIdx, deleting, phraseIdx, phrases])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      <ParticleBackground />
      
      <div className="relative z-10 text-center px-4">
        <p className="font-mono text-cyan-400 text-sm opacity-70 mb-4">// hello, world</p>
        <h1 className="text-6xl md:text-8xl font-bold font-mono text-white mb-6 drop-shadow-lg">
          Raksha R
        </h1>
        <p className="font-mono text-cyan-400 text-lg md:text-2xl mb-8 min-h-12">
          &gt; {displayText}
          <span className="animate-pulse">█</span>
        </p>
        
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <div className="bg-gray-800/50 border border-gray-700 text-amber-400 font-mono text-xs px-4 py-2 rounded">
            🏆 Sber AI Hackathon — 3rd Place
          </div>
          <div className="bg-gray-800/50 border border-gray-700 text-amber-400 font-mono text-xs px-4 py-2 rounded">
            📊 CGPA 9.22 / 10
          </div>
        </div>

        <a
          href="#projects"
          className="inline-block border border-cyan-400 text-cyan-400 font-mono px-8 py-3 rounded hover:bg-cyan-400 hover:text-black transition-all"
        >
          View My Work →
        </a>
      </div>
    </section>
  )
}
