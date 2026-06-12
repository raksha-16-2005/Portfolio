"use client"

export function Projects() {
  const projects = [
    {
      icon: "🛡️",
      title: "Security Intelligence & Threat Analytics",
      stack: ["Python", "Next.js", "XGBoost"],
      description: "ML threat detection backend using XGBoost and CUSUM-based anomaly detection to identify 10+ network attack types in real time. Includes a live attack map and AI analyst panel.",
    },
    {
      icon: "🎤",
      title: "KuChiKu — AI Interview Prep Platform",
      stack: ["React", "VAPI", "Gemini API"],
      description: "Voice-driven AI interview simulator using VAPI voice agents and Gemini API. Generates role-specific questions, evaluates responses, and delivers per-topic scoring with gap analysis.",
    },
    {
      icon: "🔧",
      title: "AI DevTools Debugging Plugin",
      stack: ["JavaScript", "AI API", "DevTools"],
      description: "Hackathon project (3rd place). Browser plugin capturing JS errors and using AI for root cause analysis. Displays inline patch suggestions directly in the Chrome DevTools panel.",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 bg-black">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-cyan-400 text-xs opacity-60 mb-2">$ ls projects/</p>
        <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-12">Projects</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <div key={idx} className="bg-gray-900 border border-gray-700 rounded-lg p-6 hover:border-cyan-400 hover:shadow-lg hover:shadow-cyan-400/10 transition-all group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-3xl">{project.icon}</span>
                <div className="flex flex-wrap gap-2 justify-end">
                  {project.stack.map((tech) => (
                    <span key={tech} className="font-mono text-xs bg-cyan-500/20 text-cyan-400 px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-3">{project.title}</h3>
              <p className="text-gray-300 text-sm leading-relaxed">{project.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
