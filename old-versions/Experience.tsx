const experiences = [
  {
    role: 'Senior Software Engineer',
    company: 'Infosys',
    year: '2020-2023',
    desc: 'Built enterprise systems and data-driven applications.',
    highlights: ['Cloud Architecture', 'Data Pipelines', 'System Design']
  },
  {
    role: 'Data Analyst Intern',
    company: 'BlueCrest',
    year: '2024',
    desc: 'Worked on dashboards, inventory analytics, and pipelines.',
    highlights: ['Power BI', 'SQL Analytics', 'Process Automation']
  },
]

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-bold mb-12 text-center" style={{color: 'white'}}>
          Experience
        </h2>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {experiences.map((item) => (
            <div
              key={item.role}
              className="glass-card rounded-2xl p-8 group cursor-default"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-semibold mb-1 group-hover:text-purple-400 transition-colors" style={{color: 'white'}}>
                    {item.role}
                  </h3>
                  <p className="font-medium text-lg" style={{color: '#c084fc'}}>{item.company}</p>
                </div>
                <span className="text-sm bg-white/5 px-3 py-1 rounded-full" style={{color: '#9ca3af'}}>
                  {item.year}
                </span>
              </div>
              
              <p className="mb-4 text-lg" style={{color: '#9ca3af'}}>{item.desc}</p>
              
              <div className="flex flex-wrap gap-2">
                {item.highlights.map((highlight) => (
                  <span key={highlight} className="text-sm bg-purple-400/10 px-3 py-1 rounded" style={{color: '#c084fc'}}>
                    {highlight}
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