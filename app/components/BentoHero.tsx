'use client'
import { useState, useEffect } from 'react'

export default function MergedAnimatedPortfolio() {
  const [activeSection, setActiveSection] = useState('home')
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // Navigation
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: 'smooth' })
    setActiveSection(sectionId)
  }

  // Detailed Skills Data
  const skillsData = [
    {
      id: 'ai-ml',
      title: 'AI & Machine Learning',
      //icon: '⚡',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      skills: ['Python (Pandas, NumPy, scikit-learn)', 'XGBoost, Prophet', 'Hugging Face Transformers', 'PyTorch', 'LLMs & RAG', 'SHAP']
    },
    {
      id: 'data-eng',
      title: 'Data Engineering',
      //icon: '🔧',
      color: 'linear-gradient(135deg, #764ba2 0%, #f093fb 100%)',
      skills: ['dbt, Airflow', 'Snowflake, BigQuery', 'Hive, Hadoop, Spark', 'PySpark', 'Pinecone, FAISS']
    },
    {
      id: 'analytics',
      title: 'Programming & Analytics',
      //icon: '💻',
      color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      skills: ['Python (ARIMA, A/B Testing)', 'Data Cleaning', 'Forecasting', 'Ad-hoc Reporting', 'Statistical Analysis']
    },
    {
      id: 'databases',
      title: 'Databases',
      //icon: '📦',
      color: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      skills: ['SQL & NoSQL', 'T-SQL', 'PostgreSQL', 'MongoDB', 'MySQL', 'Redis']
    },
    {
      id: 'visualization',
      title: 'Data Visualization',
      //icon: '📊',
      color: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      skills: ['Power BI (DAX, Power Query)', 'Data Modeling', 'Tableau', 'Looker', 'QuickSight', 'Row-Level Security']
    },
    {
      id: 'backend',
      title: 'Backend & Deployment',
      //icon: '🔗',
      color: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
      skills: ['FastAPI, REST APIs', 'Docker, Microservices', 'JSON/ETL Processing', 'Model Serving']
    },
    {
      id: 'cloud',
      title: 'Cloud & DevOps',
      //icon: '🌐',
      color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      skills: ['AWS (SageMaker, Lambda, Glue)', 'Azure Data Factory', 'GCP BigQuery', 'Git, CI/CD', 'MLflow', 'GitHub Actions']
    }
  ]

  return (
    <>
      {/* Animated Background */}
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
          100% { transform: translateY(0px) rotate(360deg); }
        }
        @keyframes pulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.05); opacity: 0.9; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes slideInLeft {
          from { transform: translateX(-50px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(50px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideInUp {
          from { transform: translateY(50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes slideInDown {
          from { transform: translateY(-50px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        @keyframes gradientShift {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
        @keyframes floatBubble {
          0% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(30px, -30px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0, 0) scale(1); }
        }
        .floating-shapes {
          position: absolute;
          width: 100%;
          height: 100%;
          overflow: hidden;
          z-index: 0;
        }
        .shape {
          position: absolute;
          opacity: 0.1;
          animation: float 15s ease-in-out infinite;
        }
        body {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          background-size: 400% 400%;
          animation: gradientShift 15s ease infinite;
        }
        /* Hide scrollbar for Chrome, Safari and Opera */
        #projects-container::-webkit-scrollbar {
          display: none;
        }
        
        /* Responsive Styles */
        @media (max-width: 768px) {
          .floating-shapes { display: none; }
          .shape { display: none; }
        }
        
        @media (max-width: 640px) {
          body { 
            font-size: 14px;
          }
        }
      `}</style>

      {/* Fixed Navigation Bar */}
      <nav style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        background: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid #e9ecef',
        zIndex: 1000,
        padding: '16px 0',
        animation: isLoaded ? 'slideInDown 0.6s ease' : 'none'
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '0 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h3 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'pulse 2s ease-in-out infinite'
          }}>
            AM
          </h3>
          
          {/* Desktop Navigation */}
          <div style={{ 
            display: typeof window !== 'undefined' && window.innerWidth <= 768 ? 'none' : 'flex', 
            gap: '32px' 
          }}>
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item, index) => (
              <button
                key={item}
                onClick={() => {
                  scrollToSection(item.toLowerCase())
                  setIsMobileMenuOpen(false)
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  fontSize: '16px',
                  fontWeight: '500',
                  color: activeSection === item.toLowerCase() ? '#667eea' : '#666',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  animation: isLoaded ? `slideInDown 0.6s ease ${index * 0.1}s both` : 'none'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.color = '#667eea'
                  e.currentTarget.style.transform = 'translateY(-2px)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.color = activeSection === item.toLowerCase() ? '#667eea' : '#666'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                {item}
              </button>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              display: typeof window !== 'undefined' && window.innerWidth > 768 ? 'none' : 'block',
              background: 'none',
              border: 'none',
              fontSize: '24px',
              cursor: 'pointer',
              color: '#667eea'
            }}
          >
            {isMobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
        
        {/* Mobile Menu Dropdown - Only shows on mobile when menu is open */}
        {isMobileMenuOpen && typeof window !== 'undefined' && window.innerWidth <= 768 && (
          <div style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            right: 0,
            background: 'white',
            borderTop: '1px solid #e9ecef',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            padding: '20px',
            animation: 'slideInDown 0.3s ease'
          }}>
            {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => {
                  scrollToSection(item.toLowerCase())
                  setIsMobileMenuOpen(false)
                }}
                style={{
                  display: 'block',
                  width: '100%',
                  padding: '12px',
                  background: 'none',
                  border: 'none',
                  fontSize: '16px',
                  fontWeight: '500',
                  color: activeSection === item.toLowerCase() ? '#667eea' : '#666',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => e.currentTarget.style.color = '#667eea'}
                onMouseOut={(e) => e.currentTarget.style.color = activeSection === item.toLowerCase() ? '#667eea' : '#666'}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section - Compact Modern Layout */}
      <section id="home" style={{
        minHeight: typeof window !== 'undefined' && window.innerWidth <= 768 ? '100vh' : '70vh',
        paddingTop: '80px',
        paddingBottom: typeof window !== 'undefined' && window.innerWidth <= 768 ? '40px' : '60px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 20%, #f093fb 40%, #667eea 60%, #764ba2 80%, #f093fb 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 20s ease infinite',
        display: 'flex',
        alignItems: 'center',
        position: 'relative'
      }}>
        {/* Floating Background Shapes */}
        <div className="floating-shapes">
          <div className="shape" style={{ 
            left: '10%', 
            top: '20%', 
            width: '80px', 
            height: '80px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          }}></div>
          <div className="shape" style={{ 
            right: '15%', 
            top: '60%', 
            width: '60px', 
            height: '60px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            animation: 'float 15s ease-in-out infinite 5s'
          }}></div>
          <div className="shape" style={{ 
            left: '50%', 
            bottom: '10%', 
            width: '100px', 
            height: '100px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
            animation: 'float 15s ease-in-out infinite 10s'
          }}></div>
        </div>

        <div style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '0 20px',
          width: '100%',
          position: 'relative',
          zIndex: 1
        }}>
          <div style={{
            display: 'flex',
            flexDirection: typeof window !== 'undefined' && window.innerWidth <= 968 ? 'column' : 'row',
            alignItems: 'center',
            gap: typeof window !== 'undefined' && window.innerWidth <= 968 ? '30px' : '60px'
          }}>
            {/* Left Side - Photo */}
            <div style={{
              flex: typeof window !== 'undefined' && window.innerWidth <= 968 ? 'none' : '0 0 35%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              {/* Photo */}
              <div style={{
                width: typeof window !== 'undefined' && window.innerWidth <= 768 ? '200px' : '250px',
                height: typeof window !== 'undefined' && window.innerWidth <= 768 ? '200px' : '250px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '6px solid rgba(255,255,255,0.3)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                animation: isLoaded ? 'slideInLeft 0.8s ease, pulse 3s ease-in-out infinite' : 'none',
                transition: 'all 0.3s',
                cursor: 'pointer',
                position: 'relative'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'scale(1.05) rotate(5deg)'
                e.currentTarget.style.boxShadow = '0 30px 80px rgba(0,0,0,0.4)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'scale(1) rotate(0deg)'
                e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,0.3)'
              }}>
                <img
                  src="/me.jpeg"
                  alt="Anusree Mohanan"
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover',
                    transition: 'transform 0.3s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                  onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  onError={(e) => {
                    e.currentTarget.src = 'data:image/svg+xml,%3Csvg width="250" height="250" xmlns="http://www.w3.org/2000/svg"%3E%3Ccircle cx="125" cy="125" r="125" fill="%23ddd"/%3E%3Ctext x="50%25" y="50%25" text-anchor="middle" dy=".3em" fill="%23999" font-family="sans-serif" font-size="20"%3EPhoto%3C/text%3E%3C/svg%3E'
                  }}
                />
              </div>
            </div>

            {/* Right Side - Content */}
            <div style={{
              flex: '1',
              textAlign: typeof window !== 'undefined' && window.innerWidth <= 968 ? 'center' : 'left'
            }}>
              {/* Name */}
              <h1 style={{ 
                fontSize: typeof window !== 'undefined' && window.innerWidth <= 768 ? '36px' : '48px',
                fontWeight: 'bold', 
                marginBottom: '20px', 
                color: 'white',
                animation: isLoaded ? 'slideInRight 0.8s ease 0.3s both' : 'none',
                lineHeight: 1.1
              }}>
                Anusree Mohanan
              </h1>

              {/* Title with animated background */}
              <h2 style={{ 
                fontSize: typeof window !== 'undefined' && window.innerWidth <= 768 ? '22px' : '32px',
                color: 'rgba(255,255,255,0.95)', 
                marginBottom: '28px',
                fontWeight: '500',
                animation: isLoaded ? 'slideInRight 0.8s ease 0.4s both' : 'none'
              }}>
                Data Engineer & 
                <span style={{
                  background: 'linear-gradient(90deg, #ffd89b 0%, #19547b 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontWeight: '700',
                  marginLeft: '8px'
                }}>
                  AI Architect
                </span>
              </h2>

              {/* Description */}
              <p style={{
                fontSize: typeof window !== 'undefined' && window.innerWidth <= 768 ? '16px' : '18px',
                lineHeight: '1.7',
                color: 'rgba(255,255,255,0.9)',
                marginBottom: '36px',
                maxWidth: '550px',
                margin: typeof window !== 'undefined' && window.innerWidth <= 968 ? '0 auto 36px' : '0 0 36px 0',
                animation: isLoaded ? 'slideInUp 0.8s ease 0.5s both' : 'none'
              }}>
                Building intelligent data solutions that bridge engineering excellence with AI innovation. 
                Specializing in scalable pipelines, machine learning, and transforming complex data into actionable insights.
              </p>

              {/* CTA Buttons - Horizontal layout */}
              <div style={{ 
                display: 'flex', 
                gap: '14px',
                flexWrap: 'wrap',
                animation: isLoaded ? 'slideInUp 0.8s ease 0.6s both' : 'none',
                justifyContent: typeof window !== 'undefined' && window.innerWidth <= 968 ? 'center' : 'flex-start',
                marginBottom: '30px'
              }}>
                <button
                  onClick={() => scrollToSection('projects')}
                  style={{
                    padding: '12px 28px',
                    background: 'white',
                    color: '#667eea',
                    border: 'none',
                    borderRadius: '10px',
                    fontWeight: '600',
                    fontSize: '15px',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    transform: 'translateY(0)',
                    boxShadow: '0 8px 24px rgba(255,255,255,0.25)'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(255,255,255,0.35)'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(255,255,255,0.25)'
                  }}
                >
                  View Projects
                </button>
                <button
                  style={{
                    padding: '12px 28px',
                    background: 'transparent',
                    color: 'white',
                    border: '2px solid white',
                    borderRadius: '10px',
                    fontWeight: '600',
                    fontSize: '15px',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                    e.currentTarget.style.boxShadow = '0 12px 32px rgba(255,255,255,0.2)'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'transparent'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }}
                >
                  Download CV
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  style={{
                    padding: '12px 28px',
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(10px)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '10px',
                    fontWeight: '600',
                    fontSize: '15px',
                    cursor: 'pointer',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.25)'
                    e.currentTarget.style.transform = 'translateY(-2px)'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  Let's Connect
                </button>
              </div>

              {/* Social Links - More compact */}
              <div style={{
                display: 'flex',
                gap: '12px',
                animation: isLoaded ? 'slideInUp 0.8s ease 0.7s both' : 'none',
                justifyContent: typeof window !== 'undefined' && window.innerWidth <= 968 ? 'center' : 'flex-start'
              }}>
                <a
                  href="https://github.com/anusreemohanan"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    textDecoration: 'none',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'white'
                    e.currentTarget.style.color = '#667eea'
                    e.currentTarget.style.transform = 'translateY(-3px) rotate(10deg)'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.transform = 'translateY(0) rotate(0deg)'
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                </a>
                <a
                  href="https://linkedin.com/in/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    textDecoration: 'none',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'white'
                    e.currentTarget.style.color = '#0077B5'
                    e.currentTarget.style.transform = 'translateY(-3px) rotate(10deg)'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.transform = 'translateY(0) rotate(0deg)'
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
                <a
                  href="mailto:your.email@example.com"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '10px',
                    background: 'rgba(255,255,255,0.15)',
                    backdropFilter: 'blur(10px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    textDecoration: 'none',
                    transition: 'all 0.3s'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.background = 'white'
                    e.currentTarget.style.color = '#EA4335'
                    e.currentTarget.style.transform = 'translateY(-3px) rotate(10deg)'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.15)'
                    e.currentTarget.style.color = 'white'
                    e.currentTarget.style.transform = 'translateY(0) rotate(0deg)'
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section - Detailed with Animations */}
      <section id="about" style={{
        padding: '100px 20px',
        background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 25%, #f0f4ff 50%, #ffffff 75%, #f8f9fa 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Floating decorative elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '200px',
          height: '200px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          opacity: 0.05,
          animation: 'floatBubble 20s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '15%',
          right: '10%',
          width: '150px',
          height: '150px',
          borderRadius: '30%',
          background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          opacity: 0.05,
          animation: 'floatBubble 25s ease-in-out infinite',
          animationDelay: '5s'
        }} />
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '48px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: isLoaded ? 'slideInUp 0.8s ease' : 'none'
          }}>
            About Me
          </h2>
          
          <div style={{
            fontSize: '18px',
            lineHeight: '1.8',
            color: '#333',
            animation: isLoaded ? 'slideInUp 0.8s ease 0.2s both' : 'none'
          }}>
            <p style={{ marginBottom: '24px' }}>
              I'm a data professional who approaches complex problems with the mindset of a puzzle solver. 
              Like working through a Sudoku grid, I find satisfaction in identifying patterns, respecting 
              constraints, and discovering elegant solutions within complex systems.
            </p>
            
            <p style={{ marginBottom: '32px' }}>
              My journey spans across multiple domains - from implementing big data solutions at Hexaware Technologies 
              and LTIMindtree to diving deep into data analytics at BlueCrest. This diverse experience has shaped my unique 
              perspective on data challenges, allowing me to bridge the gap between engineering excellence 
              and analytical insights.
            </p>

            <h3 style={{ 
              fontSize: '24px', 
              fontWeight: '600', 
              marginBottom: '24px',
              color: '#1a1a2e',
              animation: isLoaded ? 'slideInLeft 0.8s ease 0.4s both' : 'none'
            }}>
              What Drives Me
            </h3>
            
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '24px',
              marginBottom: '32px'
            }}>
              {[
                {
                  title: '🧩 Problem Solving',
                  subtitle: 'Finding elegant solutions to complex data challenges',
                  color: '#667eea',
                  delay: '0.5s'
                },
                {
                  title: '🔄 System Thinking',
                  subtitle: 'Building end-to-end solutions that scale and adapt',
                  color: '#764ba2',
                  delay: '0.6s'
                },
                {
                  title: '💡 Innovation',
                  subtitle: 'Leveraging AI to create intelligent, automated systems',
                  color: '#f093fb',
                  delay: '0.7s'
                }
              ].map((item, index) => (
                <div key={index} style={{
                  padding: '24px',
                  background: '#f8f9fa',
                  borderRadius: '16px',
                  borderLeft: `4px solid ${item.color}`,
                  animation: isLoaded ? `slideInUp 0.8s ease ${item.delay} both` : 'none',
                  transition: 'all 0.3s',
                  cursor: 'default'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateY(-5px)'
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}>
                  <h4 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '12px', color: item.color }}>
                    {item.title}
                  </h4>
                  <p style={{ fontSize: '14px', color: '#666' }}>
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>

            <p style={{ 
              marginBottom: '24px',
              animation: isLoaded ? 'slideInUp 0.8s ease 0.8s both' : 'none'
            }}>
              Currently, I'm focused on the intersection of data engineering and artificial intelligence, 
              building systems that not only process data efficiently but also learn and adapt. My work 
              with LLMs and neural networks has opened new possibilities for creating truly intelligent 
              data pipelines.
            </p>
          </div>
        </div>
      </section>

      {/* Detailed Skills Section with Animations */}
      <section id="skills" style={{
        padding: '100px 20px',
        background: 'linear-gradient(180deg, #ffffff 0%, #f0f4ff 50%, #e8ecff 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated background pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(118, 75, 162, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 40% 20%, rgba(240, 147, 251, 0.1) 0%, transparent 50%)`,
          animation: 'floatBubble 30s ease-in-out infinite'
        }} />
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '16px',
            textAlign: 'center',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: isLoaded ? 'slideInUp 0.8s ease' : 'none'
          }}>
            Technical Skills
          </h2>
          <p style={{
            textAlign: 'center',
            fontSize: '18px',
            color: '#666',
            marginBottom: '48px',
            animation: isLoaded ? 'slideInUp 0.8s ease 0.2s both' : 'none'
          }}>
            Full-stack data professional with expertise across the entire data lifecycle
          </p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
            gap: '24px'
          }}>
            {skillsData.map((category, index) => (
              <div
                key={category.id}
                style={{
                  background: hoveredSkill === category.id 
                    ? category.color 
                    : 'white',
                  borderRadius: '20px',
                  padding: '32px',
                  boxShadow: hoveredSkill === category.id 
                    ? '0 20px 60px rgba(0,0,0,0.2)' 
                    : '0 5px 20px rgba(0,0,0,0.08)',
                  transition: 'all 0.4s',
                  cursor: 'pointer',
                  transform: hoveredSkill === category.id ? 'translateY(-10px) scale(1.02)' : 'translateY(0)',
                  border: hoveredSkill === category.id ? 'none' : '2px solid #f0f0f0',
                  animation: isLoaded ? `slideInUp 0.8s ease ${index * 0.1}s both` : 'none'
                }}
                onMouseEnter={() => setHoveredSkill(category.id)}
                onMouseLeave={() => setHoveredSkill(null)}
              >
                <div style={{
                  fontSize: '48px',
                  marginBottom: '16px',
                  transform: hoveredSkill === category.id ? 'scale(1.1)' : 'scale(1)',
                  transition: 'transform 0.3s'
                }}>

                </div>
                <h3 style={{
                  fontSize: '22px',
                  fontWeight: '600',
                  marginBottom: '20px',
                  color: hoveredSkill === category.id ? 'white' : '#1a1a2e'
                }}>
                  {category.title}
                </h3>
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px'
                }}>
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      style={{
                        padding: '6px 12px',
                        background: hoveredSkill === category.id 
                          ? 'rgba(255,255,255,0.25)' 
                          : '#f8f9fa',
                        backdropFilter: hoveredSkill === category.id ? 'blur(10px)' : 'none',
                        borderRadius: '12px',
                        fontSize: '13px',
                        color: hoveredSkill === category.id ? 'white' : '#666',
                        fontWeight: '500',
                        transition: 'all 0.3s',
                        animation: hoveredSkill === category.id 
                          ? `slideInUp 0.5s ease ${skillIndex * 0.05}s both` 
                          : 'none'
                      }}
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

      {/* Projects Section - Detailed with Animations */}
      <section id="projects" style={{
        padding: '100px 20px',
        background: 'linear-gradient(135deg, #f5f3ff 0%, #ffffff 25%, #e8e6f2 50%, #ffffff 75%, #f5f3ff 100%)',
        backgroundSize: '400% 400%',
        animation: 'gradientShift 25s ease infinite',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Geometric decorations */}
        <div style={{
          position: 'absolute',
          top: '5%',
          right: '10%',
          width: '100px',
          height: '100px',
          background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
          opacity: 0.1,
          transform: 'rotate(45deg)',
          animation: 'float 20s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          width: '80px',
          height: '80px',
          background: 'linear-gradient(45deg, #764ba2 0%, #667eea 100%)',
          opacity: 0.1,
          borderRadius: '20%',
          animation: 'floatBubble 18s ease-in-out infinite'
        }} />
        <div style={{
          maxWidth: '1100px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '48px',
            textAlign: 'center',
            color: '#1a1a2e',
            animation: isLoaded ? 'slideInUp 0.8s ease' : 'none'
          }}>
            Featured Projects
          </h2>

          <div style={{ position: 'relative' }}>
            {/* Navigation Buttons */}
            <button
              onClick={() => {
                const container = document.getElementById('projects-container')
                if (container) {
                  container.scrollBy({ left: -400, behavior: 'smooth' })
                }
              }}
              style={{
                position: 'absolute',
                left: '-20px',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10,
                background: 'white',
                border: '2px solid #667eea',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '24px',
                color: '#667eea',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#667eea'
                e.currentTarget.style.color = 'white'
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'white'
                e.currentTarget.style.color = '#667eea'
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)'
              }}
            >
              ←
            </button>

            <button
              onClick={() => {
                const container = document.getElementById('projects-container')
                if (container) {
                  container.scrollBy({ left: 400, behavior: 'smooth' })
                }
              }}
              style={{
                position: 'absolute',
                right: '-20px',
                top: '50%',
                transform: 'translateY(-50%)',
                zIndex: 10,
                background: 'white',
                border: '2px solid #667eea',
                borderRadius: '50%',
                width: '50px',
                height: '50px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                fontSize: '24px',
                color: '#667eea',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                transition: 'all 0.3s'
              }}
              onMouseOver={(e) => {
                e.currentTarget.style.background = '#667eea'
                e.currentTarget.style.color = 'white'
                e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.background = 'white'
                e.currentTarget.style.color = '#667eea'
                e.currentTarget.style.transform = 'translateY(-50%) scale(1)'
              }}
            >
              →
            </button>

            {/* Scrollable Container */}
            <div
              id="projects-container"
              style={{
                display: 'flex',
                gap: '32px',
                overflowX: 'auto',
                scrollBehavior: 'smooth',
                padding: '20px 0',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none'
              }}
            >
              {[
                {
                  title: 'MediAid AI',
                  icon: '🏥',
                  desc: 'Advanced AI medical assistant with 5 core AI technologies: RAG system with FAISS (94.2% accuracy), multimodal OCR, synthetic data generation, and ML health risk models.',
                  features: [
                    '27K+ WHO/CDC docs indexed with OpenAI embeddings',
                    'Heart disease & diabetes prediction (87.5% accuracy)',
                    'OCR text extraction from medical documents (92.1% accuracy)',
                    'Real-time medical Q&A with <500ms response'
                  ],
                  tech: ['Python', 'FAISS', 'LlamaIndex', 'OpenAI GPT-3.5', 'Streamlit', 'XGBoost'],
                  github: 'https://github.com/anumohan10/Mediaid-AI'
                },
                {
                  title: 'NOVA: Zero-Click CRM',
                  icon: '🎯',
                  desc: 'AI-powered CRM that auto-populates from emails, calls, and voice notes using Google Cloud Vertex AI. Eliminates manual data entry with intelligent automation.',
                  features: [
                    'Voice-to-structured CRM using Gemini Pro 2.5',
                    'BigQuery for scalable contact data storage',
                    'Auto-extracts deal value, contacts, next steps from communications',
                    'Natural language search for relationship insights'
                  ],
                  tech: ['GCP Vertex AI', 'Gemini Pro 2.5', 'BigQuery', 'Cloud Functions', 'Speech-to-Text'],
                  github: 'https://github.com/anumohan10/nova-crm'
                },
                {
                  title: 'Telecom Customer Insights',
                  icon: '📡',
                  desc: 'AutoML-driven telecom customer retention analysis with comprehensive churn prediction and customer segmentation using H2O AutoML framework.',
                  features: [
                    'H2O AutoML for automated model selection',
                    'SHAP analysis for model interpretability',
                    'Partial dependence plots for feature impact',
                    'Hyperparameter tuning for optimal performance'
                  ],
                  tech: ['H2O AutoML', 'Python', 'SHAP', 'Pandas', 'Scikit-learn'],
                  github: 'https://github.com/anumohan10/Telecom-Customer-Insights-and-Retention-Analysis'
                },
                {
                  title: 'SkillPath AI',
                  icon: '🎓',
                  desc: 'AI-powered personalized learning path generator with ELT pipelines processing 100K+ courses, reducing search time by 50% through intelligent matching.',
                  features: [
                    'Snowflake + dbt ELT pipelines for course data',
                    'RAG + NLP for resume-to-learning path mapping',
                    'Streamlit UI with LLM chatbot integration',
                    'Improved upskilling relevance by 35%'
                  ],
                  tech: ['Snowflake', 'dbt', 'LangChain', 'Streamlit', 'OpenAI', 'PostgreSQL'],
                  github: 'https://github.com/anumohan10/skillpath-ai'
                },
                {
                  title: 'Multi-Warehouse RL Optimizer',
                  icon: '📦',
                  desc: 'Reinforcement learning framework for inventory optimization using PPO & DQN agents, achieving 98.8% service levels while reducing costs by 48%.',
                  features: [
                    'Agent-based RL framework (PPO & DQN)',
                    '98.8% service levels with 48% cost reduction',
                    'Simulation dashboards in Streamlit',
                    'Real-time policy visualization'
                  ],
                  tech: ['Python', 'TensorFlow', 'PPO/DQN', 'Streamlit', 'NumPy'],
                  github: 'https://github.com/anumohan10/warehouse-rl'
                },
                {
                  title: 'Urban Collision Analytics',
                  icon: '🚗',
                  desc: 'Processed 2.4M+ traffic collision records with geospatial analysis, providing city planners with data-driven insights for road safety improvements.',
                  features: [
                    '2.4M+ traffic collision records analyzed',
                    'Dimensional modeling in ER Studio',
                    'Geospatial dashboards in Tableau/Power BI',
                    'Pattern analysis across major US cities'
                  ],
                  tech: ['Talend', 'Python', 'ER Studio', 'Tableau', 'Power BI', 'PostgreSQL'],
                  github: 'https://github.com/anumohan10/urban-collision-analytics'
                }
              ].map((project, index) => (
                <div
                  key={project.title}
                  style={{
                    minWidth: '380px',
                    maxWidth: '380px',
                    background: 'white',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    border: '2px solid #667eea',
                    boxShadow: '0 10px 40px rgba(102, 126, 234, 0.1)',
                    transition: 'all 0.3s',
                    animation: isLoaded ? `slideInUp 0.8s ease ${index * 0.1}s both` : 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)'
                    e.currentTarget.style.boxShadow = '0 20px 60px rgba(102, 126, 234, 0.25)'
                    e.currentTarget.style.borderColor = '#764ba2'
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)'
                    e.currentTarget.style.boxShadow = '0 10px 40px rgba(102, 126, 234, 0.1)'
                    e.currentTarget.style.borderColor = '#667eea'
                  }}
                >
                  <div style={{
                    height: '180px',
                    background: index % 2 === 0 ? '#667eea' : '#764ba2',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '64px',
                    animation: 'pulse 3s ease-in-out infinite',
                    transition: 'background 0.3s'
                  }}>
                    {project.icon}
                  </div>
                  <div style={{ 
                    padding: '28px',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column'
                  }}>
                    <h3 style={{ 
                      fontSize: '24px', 
                      fontWeight: 'bold', 
                      marginBottom: '12px', 
                      color: '#1a1a2e',
                      minHeight: '32px'
                    }}>
                      {project.title}
                    </h3>
                    <p style={{ 
                      fontSize: '14px', 
                      color: '#666', 
                      marginBottom: '20px', 
                      lineHeight: '1.6',
                      minHeight: '80px'
                    }}>
                      {project.desc}
                    </p>
                    <div style={{ marginBottom: '20px', flex: 1 }}>
                      <h4 style={{ fontSize: '13px', fontWeight: '600', marginBottom: '10px', color: '#333' }}>
                        Key Achievements:
                      </h4>
                      <ul style={{ fontSize: '12px', color: '#666', paddingLeft: '16px', margin: 0 }}>
                        {project.features.slice(0, 3).map((feature, i) => (
                          <li key={i} style={{ marginBottom: '4px', lineHeight: '1.4' }}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
                      {project.tech.slice(0, 4).map(tech => (
                        <span key={tech} style={{
                          padding: '4px 10px',
                          background: 'white',
                          border: '1px solid #667eea',
                          borderRadius: '6px',
                          fontSize: '11px',
                          color: '#667eea',
                          transition: 'all 0.3s'
                        }}
                        onMouseOver={(e) => {
                          e.currentTarget.style.background = '#667eea'
                          e.currentTarget.style.color = 'white'
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.background = 'white'
                          e.currentTarget.style.color = '#667eea'
                        }}>
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 4 && (
                        <span style={{
                          padding: '4px 10px',
                          background: '#f8f9fa',
                          borderRadius: '6px',
                          fontSize: '11px',
                          color: '#666'
                        }}>
                          +{project.tech.length - 4} more
                        </span>
                      )}
                    </div>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: '#667eea',
                        fontWeight: '600',
                        textDecoration: 'none',
                        transition: 'all 0.3s',
                        fontSize: '14px'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.transform = 'translateX(5px)'
                        e.currentTarget.style.color = '#764ba2'
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.transform = 'translateX(0)'
                        e.currentTarget.style.color = '#667eea'
                      }}
                    >
                      View on GitHub →
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section with Animations */}
      <section id="experience" style={{
        padding: '100px 20px',
        background: 'linear-gradient(180deg, #ffffff 0%, #f5f3ff 25%, #ede7ff 50%, #f5f3ff 75%, #ffffff 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated dots pattern */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundImage: `radial-gradient(circle, rgba(102, 126, 234, 0.15) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          opacity: 0.3,
          animation: 'floatBubble 40s ease-in-out infinite'
        }} />
        <div style={{
          maxWidth: '800px',
          margin: '0 auto'
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '48px',
            textAlign: 'center',
            color: '#1a1a2e',
            animation: isLoaded ? 'slideInUp 0.8s ease' : 'none'
          }}>
            Experience
          </h2>

          <div style={{ position: 'relative' }}>
            {/* Timeline line */}
            <div style={{
              position: 'absolute',
              left: '24px',
              top: '0',
              bottom: '0',
              width: '2px',
              background: 'linear-gradient(180deg, #667eea 0%, #764ba2 100%)'
            }} />

            {/* Experience items */}
            {[
              {
                title: 'Analytics Intern',
                company: 'BlueCrest',
                period: 'Jul 2024 - Dec 2024',
                desc: '',
                skills: ['Power BI', 'Data Analysis', 'SQL', 'Process Automation'],
                color: '#667eea',
                delay: '0.2s'
              },
              {
                title: 'Data Engineer',
                company: 'LTIMindtree',
                period: 'Dec 2021 - Aug 2023',
                desc: '',
                skills: ['Big Data', 'Python', 'ETL Pipelines', 'Data Processing'],
                color: '#764ba2',
                delay: '0.4s'
              },
              {
                title: 'Big Data Engineer',
                company: 'Hexaware Technologies',
                period: 'Jan 2021 - Nov 2021',
                desc: '',
                skills: ['Hive', 'Python', 'Hadoop', 'Big Data Analytics'],
                color: '#f093fb',
                delay: '0.6s'
              }
            ].map((exp, index) => (
              <div key={index} style={{ 
                marginBottom: index < 2 ? '48px' : '0',
                position: 'relative',
                paddingLeft: '64px',
                animation: isLoaded ? `slideInLeft 0.8s ease ${exp.delay} both` : 'none'
              }}>
                <div style={{
                  position: 'absolute',
                  left: '12px',
                  top: '8px',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: exp.color,
                  border: '4px solid white',
                  boxShadow: `0 0 0 2px ${exp.color}`,
                  animation: isLoaded ? `pulse 2s ease-in-out infinite ${exp.delay}` : 'none'
                }} />
                <div style={{
                  background: 'white',
                  borderRadius: '16px',
                  padding: '24px',
                  transition: 'all 0.3s',
                  cursor: 'default'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = 'translateX(10px)'
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = 'translateX(0)'
                  e.currentTarget.style.boxShadow = 'none'
                }}>
                  <h3 style={{ fontSize: '24px', fontWeight: '600', color: '#1a1a2e', marginBottom: '8px' }}>
                    {exp.title}
                  </h3>
                  <p style={{ fontSize: '18px', color: exp.color, marginBottom: '8px' }}>{exp.company}</p>
                  <p style={{ fontSize: '14px', color: '#999', marginBottom: '16px' }}>{exp.period}</p>
                  {exp.desc && (
                    <p style={{ fontSize: '16px', color: '#666', lineHeight: '1.6', marginBottom: '16px' }}>
                      {exp.desc}
                    </p>
                  )}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {exp.skills.map(skill => (
                      <span key={skill} style={{
                        padding: '4px 12px',
                        background: 'white',
                        borderRadius: '8px',
                        fontSize: '13px',
                        color: exp.color,
                        border: `1px solid ${exp.color}`,
                        transition: 'all 0.3s'
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.background = exp.color
                        e.currentTarget.style.color = 'white'
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.background = 'white'
                        e.currentTarget.style.color = exp.color
                      }}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section with Animations */}
      <section id="contact" style={{
        padding: '100px 20px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Animated background elements */}
        <div style={{
          position: 'absolute',
          top: '10%',
          left: '5%',
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)',
          animation: 'float 10s ease-in-out infinite'
        }} />
        <div style={{
          position: 'absolute',
          bottom: '10%',
          right: '5%',
          width: '150px',
          height: '150px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.05)',
          animation: 'float 15s ease-in-out infinite 5s'
        }} />

        <div style={{
          maxWidth: '500px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 1
        }}>
          <h2 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '24px',
            color: 'white',
            animation: isLoaded ? 'slideInUp 0.8s ease' : 'none'
          }}>
            Let's Connect
          </h2>
          <p style={{
            fontSize: '20px',
            color: 'rgba(255,255,255,0.9)',
            marginBottom: '48px',
            lineHeight: '1.6',
            animation: isLoaded ? 'slideInUp 0.8s ease 0.2s both' : 'none'
          }}>
            I'm always interested in discussing data challenges, AI innovations, 
            or potential collaborations. Feel free to reach out!
          </p>
          
          <div style={{
            display: 'flex',
            gap: '20px',
            justifyContent: 'center',
            marginBottom: '32px',
            animation: isLoaded ? 'slideInUp 0.8s ease 0.4s both' : 'none'
          }}>
            {[
              {
                href: 'https://github.com/anusreemohanan',
                icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z',
                delay: '0.5s'
              },
              {
                href: 'https://linkedin.com/in/yourprofile',
                icon: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
                delay: '0.6s'
              },
              {
                href: 'mailto:your.email@example.com',
                icon: 'M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z',
                delay: '0.7s'
              }
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target={social.href.startsWith('mailto') ? undefined : '_blank'}
                rel={social.href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '16px',
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  textDecoration: 'none',
                  transition: 'all 0.3s',
                  animation: isLoaded ? `slideInUp 0.8s ease ${social.delay} both` : 'none'
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = 'white'
                  e.currentTarget.style.color = '#667eea'
                  e.currentTarget.style.transform = 'translateY(-10px) rotate(360deg)'
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.2)'
                  e.currentTarget.style.color = 'white'
                  e.currentTarget.style.transform = 'translateY(0) rotate(0)'
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                  <path d={social.icon}/>
                </svg>
              </a>
            ))}
          </div>
          
          <a
            href="mailto:your.email@example.com"
            style={{
              display: 'inline-block',
              padding: '16px 32px',
              background: 'white',
              color: '#667eea',
              borderRadius: '12px',
              fontWeight: '600',
              fontSize: '18px',
              textDecoration: 'none',
              transition: 'all 0.3s',
              animation: isLoaded ? 'slideInUp 0.8s ease 0.8s both' : 'none'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-3px)'
              e.currentTarget.style.boxShadow = '0 10px 30px rgba(255,255,255,0.3)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = 'none'
            }}
          >
            Send me an email
          </a>
        </div>
      </section>
    </>
  )
}