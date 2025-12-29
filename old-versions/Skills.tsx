const skills = [
  {
    title: 'Machine Learning & AI',
    items: ['Supervised Learning', 'Neural Networks', 'LLMs', 'NLP'],
    icon: '🧠'
  },
  {
    title: 'Data Engineering',
    items: ['Airflow', 'dbt', 'Spark', 'Docker', 'AWS'],
    icon: '⚙️'
  },
  {
    title: 'Analytics',
    items: ['SQL', 'Statistics', 'A/B Testing', 'Pandas'],
    icon: '📊'
  },
  {
    title: 'Visualization',
    items: ['Power BI', 'Tableau', 'Plotly', 'D3.js'],
    icon: '📈'
  },
]

export default function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-16 text-center" style={{color: 'white'}}>
          Skills
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="glass-card rounded-2xl p-8 hover:scale-105 transition-transform duration-300"
            >
              <div className="text-5xl mb-6">{skill.icon}</div>
              <h3 className="mb-6 font-semibold text-2xl" style={{color: '#c084fc'}}>
                {skill.title}
              </h3>
              <ul className="text-xl space-y-3" style={{color: '#9ca3af'}}>
                {skill.items.map((item) => (
                  <li key={item} className="flex items-center">
                    <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
                    {item}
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