"use client"

import { useState, useRef, useEffect } from "react"

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

export function Contact() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: "Hey! I'm an AI trained on Raksha's resume and portfolio. Ask me anything — her projects, skills, experience, or how to get in touch.",
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim()) return

    const userMessage: ChatMessage = { role: "user", content: input }
    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    // Simulated AI response - replace with actual API call when token is set
    setTimeout(() => {
      const responses = [
        "Raksha is a B.Tech student specializing in backend engineering and AI systems. She has experience with REST APIs, RBAC systems, and machine learning threat detection.",
        "Her key projects include a security threat analytics platform using XGBoost, an AI interview prep platform with voice agents, and an AI-powered DevTools plugin that won 3rd place at a hackathon.",
        "You can reach Raksha at rakshar162005@gmail.com, or connect on GitHub (github.com/raksha-16-2005) or LinkedIn (linkedin.com/in/raksha-r-b45083295).",
        "Her technical stack includes Java, Python, TypeScript, React, Next.js, Spring Boot, Docker, and various AI/ML tools like RAG systems and anomaly detection.",
      ]
      const response = responses[Math.floor(Math.random() * responses.length)]
      
      setMessages((prev) => [...prev, { role: "assistant", content: response }])
      setLoading(false)
    }, 800)
  }

  return (
    <section id="contact" className="py-20 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-cyan-400 text-xs opacity-60 mb-2">$ ./ask_raksha.sh</p>
        <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-4">Ask AI About Me</h2>
        <p className="text-gray-400 text-sm mb-8">Powered by Claude Haiku via GitHub Models — ask anything about my work, skills, or projects.</p>

        <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden mb-8">
          <div className="h-96 overflow-y-auto p-6 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs md:max-w-md lg:max-w-lg ${
                    msg.role === "user"
                      ? "bg-cyan-500/20 border border-cyan-400/30 text-white"
                      : "bg-gray-800 border border-gray-700 text-gray-300"
                  } rounded-lg px-4 py-3`}
                >
                  <p className="font-mono text-xs mb-1">
                    {msg.role === "user" ? "you" : "raksha-ai"}
                  </p>
                  <p className="text-sm">{msg.content}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-800 border border-gray-700 text-gray-300 rounded-lg px-4 py-3">
                  <p className="font-mono text-xs mb-1">raksha-ai</p>
                  <p className="text-sm">thinking...</p>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="border-t border-gray-700 flex">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="e.g. What ML projects has she worked on?"
              className="flex-1 bg-transparent px-4 py-3 font-mono text-sm text-white placeholder-gray-500 outline-none"
            />
            <button
              onClick={handleSend}
              disabled={loading}
              className="border-l border-gray-700 px-4 py-3 text-cyan-400 hover:text-cyan-300 font-mono text-sm transition-colors disabled:opacity-50"
            >
              Send →
            </button>
          </div>

          <div className="border-t border-gray-700 px-4 py-2 bg-gray-950">
            <p className="font-mono text-xs text-gray-500">
              ⚠️ Add your GitHub Models API key in environment to enable AI responses.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="text-white font-mono text-sm mb-4">Get In Touch</h3>
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:rakshar162005@gmail.com"
              className="font-mono text-sm text-gray-300 border border-gray-700 px-4 py-2 rounded hover:border-cyan-400 hover:text-cyan-400 transition-all"
            >
              📧 rakshar162005@gmail.com
            </a>
            <a
              href="https://github.com/raksha-16-2005"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-gray-300 border border-gray-700 px-4 py-2 rounded hover:border-cyan-400 hover:text-cyan-400 transition-all"
            >
              🐙 GitHub
            </a>
            <a
              href="https://linkedin.com/in/raksha-r-b45083295"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-sm text-gray-300 border border-gray-700 px-4 py-2 rounded hover:border-cyan-400 hover:text-cyan-400 transition-all"
            >
              💼 LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
