export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <h2 className="text-6xl md:text-7xl lg:text-8xl font-bold mb-12" style={{color: 'white'}}>
          Let's Solve Something Together
        </h2>
        
        <p className="mb-12 text-2xl md:text-3xl lg:text-4xl" style={{color: '#9ca3af'}}>
          Open to conversations around data, analytics, and AI systems.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a
            href="mailto:your.email@example.com"
            className="px-10 py-5 rounded-lg bg-purple-600 hover:bg-purple-700 transition-all duration-300 font-medium hover:scale-105 hover:shadow-lg hover:shadow-purple-600/25 text-2xl"
            style={{color: 'white'}}
          >
            Email Me
          </a>
          <a
            href="https://linkedin.com/in/yourprofile"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-5 rounded-lg border-2 border-purple-400/50 hover:bg-purple-400/10 transition-all duration-300 hover:border-purple-400 text-2xl"
            style={{color: '#c084fc'}}
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/anusreemohanan"
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-5 rounded-lg border-2 border-purple-400/50 hover:bg-purple-400/10 transition-all duration-300 hover:border-purple-400 text-2xl"
            style={{color: '#c084fc'}}
          >
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}