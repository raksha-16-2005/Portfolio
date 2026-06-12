"use client"

export function Skills() {
  const skillGroups = [
    {
      title: "Languages",
      skills: ["Java", "Python", "C", "TypeScript", "JavaScript"],
    },
    {
      title: "Frameworks",
      skills: ["Spring Boot", "React", "Next.js", "Django"],
    },
    {
      title: "Tools & Databases",
      skills: ["Docker", "Git", "Firebase", "ChromaDB", "Pinecone", "Power BI"],
    },
    {
      title: "Concepts",
      skills: ["RAG", "REST API", "RBAC", "Anomaly Detection", "DSA", "DBMS"],
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 bg-gray-950">
      <div className="max-w-6xl mx-auto">
        <p className="font-mono text-cyan-400 text-xs opacity-60 mb-2">$ raksha --skills</p>
        <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-12">Skills</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillGroups.map((group, idx) => (
            <div key={idx} className="bg-gray-900 border border-gray-700 rounded-lg p-6">
              <h4 className="font-mono text-cyan-400 text-xs uppercase tracking-widest mb-6">{group.title}</h4>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="font-mono text-xs text-gray-300 bg-black border border-gray-700 px-3 py-1 rounded hover:border-cyan-400 hover:text-cyan-400 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
