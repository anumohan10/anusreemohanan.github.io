export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-6xl font-bold mb-8" style={{color: 'white'}}>
          About Me
        </h2>
        <div className="glass-card rounded-2xl p-8 md:p-12">
          <p className="text-xl md:text-2xl leading-relaxed mb-6" style={{color: '#d1d5db'}}>
            I enjoy working on problems with constraints — puzzles, systems,
            and data where structure matters more than brute force.
          </p>
          <p className="text-lg md:text-xl leading-relaxed" style={{color: '#9ca3af'}}>
            Like solving a Sudoku puzzle, I approach data challenges by identifying patterns,
            respecting constraints, and finding elegant solutions within complex systems.
            My work spans the full data lifecycle: from engineering robust pipelines
            to crafting intelligent AI agents that make decisions in real-time.
          </p>
        </div>
      </div>
    </section>
  )
}