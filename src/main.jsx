import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const base = import.meta.env.BASE_URL

// Replace these filenames with your own image filenames whenever you're ready.
const projects = [
  { id: '01', name: 'Living Room', type: 'Residential', image: 'living-room.jpg', shape: 'wide' },
  { id: '02', name: 'Kitchen', type: 'Residential', image: 'kitchen.jpg', shape: 'tall' },
  { id: '03', name: 'Main Bedroom', type: 'Residential', image: 'main-bedroom.jpg', shape: 'wide' },
  { id: '04', name: 'Children’s Room', type: 'Residential', image: 'kamar-anak.jpg', shape: 'tall' },
  { id: '05', name: 'Bathroom', type: 'Residential', image: 'bathroom.jpg', shape: 'wide' },
]

function App() {
  const [active, setActive] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoReady, setLogoReady] = useState(true)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setActive(null)
      if (event.key === 'ArrowRight' && active !== null) setActive((active + 1) % projects.length)
      if (event.key === 'ArrowLeft' && active !== null) setActive((active - 1 + projects.length) % projects.length)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = active !== null ? 'hidden' : ''
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="header">
        <a className="brand" href="#top" aria-label="Citra Anugerah home">
          {logoReady && <img className="brand-logo" src={`${base}logo.svg`} alt="Citra Anugerah" onError={() => setLogoReady(false)} />}
          {!logoReady && <span className="brand-fallback"><b>CA.</b><small>CITRA ANUGERAH</small></span>}
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? 'CLOSE −' : 'MENU +'}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#work" onClick={closeMenu}>WORK <span>01</span></a>
          <a href="#studio" onClick={closeMenu}>STUDIO <span>02</span></a>
          <a href="#contact" onClick={closeMenu}>CONTACT <span>03</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="intro">
          <div className="intro-meta"><span>INTERIOR DESIGN & BUILD</span><span>INDONESIA · EST. —</span></div>
          <h1>Spaces, <span>considered.</span></h1>
          <div className="intro-bottom">
            <p>A selection of spaces by Citra Anugerah.</p>
            <a href="#work" className="scroll-link">SCROLL TO EXPLORE <span>↓</span></a>
          </div>
        </section>

        <section className="work" id="work">
          <div className="section-line"><span>SELECTED WORK</span><span>01 — 05</span></div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <button className={`project project-${project.shape}`} key={project.id} onClick={() => setActive(index)} aria-label={`View ${project.name}`}>
                <div className="project-image-wrap">
                  <img src={`${base}images/${project.image}`} alt={project.name} loading={index === 0 ? 'eager' : 'lazy'} />
                  <span className="view-mark">↗</span>
                </div>
                <div className="project-caption"><span>{project.name}</span><span>{project.id} / {project.type}</span></div>
              </button>
            ))}
          </div>
        </section>

        <section className="studio" id="studio">
          <div className="section-line"><span>THE STUDIO</span><span>02</span></div>
          <div className="studio-content">
            <h2>Designing for<br />the way we live.</h2>
            <div className="studio-note">
              <p>Citra Anugerah is an interior design and build studio focused on creating thoughtful spaces.</p>
              <span>More about the studio coming soon.</span>
            </div>
          </div>
        </section>

        <footer id="contact">
          <div className="section-line"><span>GET IN TOUCH</span><span>03</span></div>
          <div className="footer-main">
            <h2>Have a space<br />in mind?</h2>
            <a className="contact-link" href="mailto:">START A CONVERSATION <span>↗</span></a>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} CITRA ANUGERAH</span><a href="#top">BACK TO TOP ↑</a><span>DESIGNED WITH INTENTION.</span></div>
        </footer>
      </main>

      {active !== null && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${projects[active].name} project`} onClick={() => setActive(null)}>
          <button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close">CLOSE ×</button>
          <button className="lightbox-arrow prev" onClick={(e) => { e.stopPropagation(); setActive((active - 1 + projects.length) % projects.length) }} aria-label="Previous project">←</button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={`${base}images/${projects[active].image}`} alt={projects[active].name} />
            <figcaption><span>{projects[active].name}</span><span>{projects[active].id} / 0{projects.length}</span></figcaption>
          </figure>
          <button className="lightbox-arrow next" onClick={(e) => { e.stopPropagation(); setActive((active + 1) % projects.length) }} aria-label="Next project">→</button>
        </div>
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
