"use client"

export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-black">
      <div className="max-w-4xl mx-auto">
        <p className="font-mono text-cyan-400 text-xs opacity-60 mb-2">$ cat about.txt</p>
        <h2 className="text-4xl md:text-5xl font-bold font-mono text-white mb-12">About Me</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              I'm a <strong className="text-white">B.Tech Information Science & Engineering</strong> student at RV Institute of Technology and Management (2023–2027), with a CGPA of <strong className="text-white">9.22/10</strong>.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I build backend systems and full-stack AI applications — from RBAC-secured EHR platforms at Infosys, to RAG pipelines, ML threat detectors, and a 3rd-place hackathon debugging plugin.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I'm seeking roles in <strong className="text-white">backend engineering</strong> or <strong className="text-white">AI/ML integration</strong> — scalable APIs, intelligent systems, and clean architecture.
            </p>
          </div>

          <div className="bg-gray-900 border border-gray-700 rounded-lg overflow-hidden">
            <div className="bg-gray-800 px-4 py-3 flex items-center gap-2 border-b border-gray-700">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="font-mono text-xs text-gray-400 ml-2">raksha --info</span>
            </div>
            <div className="p-5 font-mono text-sm space-y-2">
              <p><span className="text-cyan-400">role</span>    <span className="text-white">Software Eng. Student</span></p>
              <p><span className="text-cyan-400">uni</span>     <span className="text-white">RVITM, Bangalore</span></p>
              <p><span className="text-cyan-400">cgpa</span>    <span className="text-white">9.22 / 10</span></p>
              <p><span className="text-cyan-400">focus</span>   <span className="text-white">Backend + AI Systems</span></p>
              <p><span className="text-cyan-400">status</span>  <span className="text-green-400">● open to opportunities</span></p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
