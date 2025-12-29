export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative" style={{color: 'white'}}>
      {/* Background gradient orb */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-purple-600/20 rounded-full blur-3xl" />
      </div>
      
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          
          {/* Left side - Text content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold mb-8 tracking-tight" style={{color: 'white'}}>
              Anusree Mohanan
            </h1>

            <p className="text-3xl md:text-4xl lg:text-5xl mb-8 font-light tracking-wide" style={{color: '#c084fc'}}>
              Data • Analytics • AI Systems
            </p>

            <p className="max-w-3xl mx-auto lg:mx-0 mb-12 text-2xl md:text-3xl leading-relaxed" style={{color: '#9ca3af'}}>
              I explore data as an engineer, analyst, and scientist — building
              structured systems, intelligent pipelines, and AI agents that turn
              signals into decisions.
            </p>

            <div className="flex gap-4 justify-center lg:justify-start flex-wrap">
              <a
                href="#projects"
                className="px-10 py-5 rounded-lg bg-purple-600 hover:bg-purple-700 transition-all duration-300 font-medium hover:scale-105 hover:shadow-lg hover:shadow-purple-600/25 text-xl"
                style={{color: 'white'}}
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-10 py-5 rounded-lg border-2 border-purple-400/50 hover:bg-purple-400/10 transition-all duration-300 hover:border-purple-400 text-xl"
                style={{color: '#c084fc'}}
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="flex-shrink-0 lg:w-1/3">
            <div className="relative w-80 h-80 md:w-96 md:h-96 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-purple-400 rounded-full blur-2xl opacity-50"></div>
              <div className="relative rounded-full overflow-hidden border-4 border-purple-400/30 hover:border-purple-400/60 transition-all duration-300"
                   style={{
                     width: '384px',
                     height: '384px',
                     background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                   }}>
                <img
                  src="/me.jpg"
                  alt="Anusree Mohanan"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    display: 'block'
                  }}
                  className="hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}