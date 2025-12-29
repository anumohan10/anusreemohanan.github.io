const projects = [
  {
    title: 'RetailIQ',
    desc: 'Real-time demand forecasting using streaming pipelines.',
    tech: ['Python', 'Kafka', 'AWS', 'TensorFlow'],
    github: '#'
  },
  {
    title: 'SkillPath AI',
    desc: 'LLM-powered personalized learning paths.',
    tech: ['LangChain', 'React', 'PostgreSQL', 'OpenAI'],
    github: '#'
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-bold mb-12 text-center" style={{color: 'white'}}>
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((proj) => (
            <div
              key={proj.title}
              className="glass-card rounded-2xl p-8 group hover:purple-glow transition-all duration-300"
            >
              <h3 className="text-3xl font-semibold mb-3 group-hover:text-purple-400 transition-colors" style={{color: 'white'}}>
                {proj.title}
              </h3>
              <p className="mb-4 text-lg leading-relaxed" style={{color: '#9ca3af'}}>
                {proj.desc}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {proj.tech.map((item) => (
                  <span key={item} className="text-sm bg-purple-400/10 px-3 py-1 rounded" style={{color: '#c084fc'}}>
                    {item}
                  </span>
                ))}
              </div>
              
              <a
                href={proj.github}
                className="inline-flex items-center font-medium text-lg group/link"
                style={{color: '#c084fc'}}
              >
                View on GitHub 
                <span className="ml-2 group-hover/link:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}