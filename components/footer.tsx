"use client"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-700 px-4 py-6 text-center">
      <p className="font-mono text-xs text-gray-500">
        Built with Next.js + TypeScript + Tailwind · {year} · Raksha R
      </p>
    </footer>
  )
}
