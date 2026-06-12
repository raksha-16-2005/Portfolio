"use client"

export function Experience() {
  const experiences = [
    {
      date: "Nov 2025 – Jan 2026",
      tag: "Internship",
      title: "Software Engineer Intern",
      company: "Infosys Springboard — MedVault EHR Platform",
      points: [
        "Designed RBAC system with 3 user roles (patient, doctor, admin) and consent-based record access",
        "Built 12+ RESTful APIs for medical record storage, retrieval, and consent management",
        "Engineered appointment scheduling engine with conflict resolution and concurrent booking queues",
        "Integrated automated notification system for reminders and health alerts",
      ],
    },
    {
      date: "2025",
      tag: "🏆 3rd Place",
      title: "Sber AI Hackathon",
      company: "AI-Powered Browser DevTools Plugin",
      points: [
        "Built an AI-powered browser DevTools plugin for real-time JS error analysis",
        "Architected end-to-end pipeline: error capture → backend API → AI root cause → fix recommendations",
        "Built interactive UI with stack trace context, error frequency trends, and inline patches",
      ],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 bg-gray-950">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-cyan-400 text-xs opacity-60 mb-2">$ ls experience/</p>
        <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-12">Experience</h2>
        
        <div className="space-y-6">
          {experiences.map((exp, idx) => (
            <div key={idx} className="bg-gray-900 border-l-4 border-cyan-400 border border-gray-700 rounded-lg p-6 hover:shadow-lg hover:shadow-cyan-400/10 transition-all">
              <div className="flex gap-4 items-center mb-3">
                <span className="font-mono text-xs text-gray-400">{exp.date}</span>
                <span className={`font-mono text-xs px-2 py-1 rounded ${exp.tag.includes("3rd") ? "bg-amber-500/20 text-amber-400" : "bg-cyan-500/20 text-cyan-400"}`}>
                  {exp.tag}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-1">{exp.title}</h3>
              <p className="font-mono text-cyan-400 text-sm mb-4">{exp.company}</p>
              <ul className="space-y-2">
                {exp.points.map((point, i) => (
                  <li key={i} className="text-gray-300 text-sm pl-4 before:content-['▸'] before:text-cyan-400 before:mr-3">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
