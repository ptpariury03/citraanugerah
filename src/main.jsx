import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const base = import.meta.env.BASE_URL

// Each folder is one build project. Add future projects here.
const projects = [
  {
    id: '01',
    title: 'Private Residence',
    category: 'RESIDENTIAL',
    year: '2026',
    location: 'INDONESIA',
    cover: 'project-01/living-room.webp',
    description: 'A complete residential interior, brought together through a considered approach to space, material and everyday living.',
    images: [
      { src: 'project-01/living-room.webp', label: 'Living room' },
      { src: 'project-01/kitchen.webp', label: 'Kitchen' },
      { src: 'project-01/main-bedroom.webp', label: 'Main bedroom' },
      { src: 'project-01/kamar-anak.webp', label: 'Children’s room' },
      { src: 'project-01/bathroom.webp', label: 'Bathroom' },
    ],
  },
  {
    id: '02',
    title: 'Quiet Forms',
    category: 'INTERIOR DESIGN & BUILD',
    year: '2026',
    location: 'INDONESIA',
    cover: 'project-02/2-1.webp',
    description: 'A calm composition of form, texture and light. This project explores how thoughtful planning and a restrained material palette can bring clarity to everyday spaces.',
    images: [
      { src: 'project-02/2-1.webp', label: 'View 01' },
      { src: 'project-02/2-2.webp', label: 'View 02' },
      { src: 'project-02/2-3.webp', label: 'View 03' },
      { src: 'project-02/2-4.webp', label: 'View 04' },
    ],
  },
  {
    id: '03',
    title: 'The Everyday Edit',
    category: 'INTERIOR DESIGN & BUILD',
    year: '2026',
    location: 'INDONESIA',
    cover: 'project-03/3-1.webp',
    description: 'Designed around the rhythm of daily life, this interior balances practical details with warm finishes and a quietly confident character.',
    images: [
      { src: 'project-03/3-1.webp', label: 'View 01' },
      { src: 'project-03/3-2.webp', label: 'View 02' },
      { src: 'project-03/3-3.webp', label: 'View 03' },
      { src: 'project-03/3-4.webp', label: 'View 04' },
    ],
  },
]

function App() {
  const [activeProject, setActiveProject] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoReady, setLogoReady] = useState(true)
  const [introDone, setIntroDone] = useState(false)
  const [projectClosing, setProjectClosing] = useState(false)
  const closeTimer = useRef(null)
  const touchStart = useRef(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroDone(true), 3200)
    return () => window.clearTimeout(timer)
  }, [])

  const openProject = (index) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    setProjectClosing(false)
    setActiveProject(index)
    window.history.pushState({ projectViewer: true }, '', '#project')
  }

  const closeProject = (fromHistory = false) => {
    if (activeProject === null || projectClosing) return
    if (!fromHistory && window.history.state?.projectViewer) window.history.back()
    setProjectClosing(true)
    closeTimer.current = window.setTimeout(() => {
      setActiveProject(null)
      setProjectClosing(false)
    }, 650)
  }

  const handlePanelTouchStart = (event) => {
    const touch = event.touches[0]
    touchStart.current = { x: touch.clientX, y: touch.clientY }
  }

  const handlePanelTouchEnd = (event) => {
    if (!touchStart.current) return
    const touch = event.changedTouches[0]
    const deltaY = touch.clientY - touchStart.current.y
    const deltaX = Math.abs(touch.clientX - touchStart.current.x)
    if (touchStart.current.y < 115 && deltaY > 85 && deltaY > deltaX * 1.2) closeProject()
    touchStart.current = null
  }

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') closeProject()
      if (activeProject !== null && event.key === 'ArrowRight') {
        setActiveProject((activeProject + 1) % projects.length)
      }
      if (activeProject !== null && event.key === 'ArrowLeft') {
        setActiveProject((activeProject - 1 + projects.length) % projects.length)
      }
    }
    const onPopState = () => {
      if (activeProject !== null) closeProject(true)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('popstate', onPopState)
    document.body.style.overflow = activeProject !== null ? 'hidden' : ''
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('popstate', onPopState)
      document.body.style.overflow = ''
    }
  }, [activeProject, projectClosing])

  useEffect(() => {
    const nodes = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'))
      return
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className={introDone ? 'opening opening-out' : 'opening'} aria-hidden="true">
        <div className="opening-inner">
          <img className="opening-logo" src={`${base}images/logo.svg`} alt="Citra Anugerah" />
          <span className="opening-kicker">INTERIOR DESIGN & BUILD</span>
          <span className="opening-line" />
          <span className="opening-caption">SPACES SHAPED AROUND LIVING · INDONESIA</span>
        </div>
      </div>

      <header className="header">
        <a className="brand" href="#top" aria-label="Citra Anugerah home">
          {logoReady && <img className="brand-logo" src={`${base}images/logo.svg`} alt="Citra Anugerah" onError={() => setLogoReady(false)} />}
          {!logoReady && <span className="brand-fallback">CA.</span>}
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? 'CLOSE −' : 'MENU +'}</button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#work" onClick={closeMenu}>WORK <span>01</span></a>
          <a href="#clients" onClick={closeMenu}>CLIENTS <span>02</span></a>
          <a href="#studio" onClick={closeMenu}>STUDIO <span>03</span></a>
          <a href="#contact" onClick={closeMenu}>CONTACT <span>04</span></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero hero-image-first">
          <div className="hero-meta"><span>INDEPENDENT INTERIOR DESIGN & BUILD</span><span>INDONESIA · EST. —</span></div>
          <div className="hero-image" data-reveal>
            <img src={`${base}images/project-01/living-room.webp`} alt="Citra Anugerah residential interior" fetchPriority="high" />
            <div className="hero-image-shade" />
            <div className="hero-title-wrap">
              <p className="hero-index">SPACES SHAPED AROUND LIVING</p>
              <h1>Making room<br /><em>for living.</em></h1>
            </div>
            <span className="hero-image-label">SELECTED WORK — 2026</span>
          </div>
          <div className="hero-bottom">
            <p>Thoughtful interiors.<br />Considered down to the detail.</p>
            <a href="#work" className="scroll-cue"><span className="scroll-dot" /> SCROLL TO EXPLORE</a>
          </div>
        </section>

        <section className="work" id="work">
          <div className="section-line"><span>SELECTED PROJECTS</span><span>0{projects.length} PROJECTS</span></div>
          <div className="project-grid">
            {projects.map((project, index) => (
              <button className={`project project-${index + 1}`} key={project.id} onClick={() => openProject(index)} data-reveal>
                <div className="project-image-wrap">
                  <img src={`${base}images/${project.cover}`} alt={project.title} loading="lazy" decoding="async" />
                  <span className="project-open">EXPLORE PROJECT <b>↗</b></span>
                  <span className="project-number">{project.id}</span>
                </div>
                <div className="project-caption">
                  <span className="project-name">{project.title}</span>
                  <span>{project.category} · {project.year}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="clients" id="clients">
          <div className="clients-inner">
            <div className="clients-topline"><span>SELECTED ORGANIZATIONS</span><span>02 — COLLABORATIONS</span></div>
            <div className="clients-intro" data-reveal>
              <h2>Good work is<br /><em>built together.</em></h2>
              <p>A selection of organizations we've had the opportunity to work alongside across different projects and industries.</p>
            </div>
            <div className="client-list" data-reveal>
              {['AIRNAV INDONESIA', 'PLN', 'JASA MARGA', 'BANK MANDIRI', 'TELKOMSEL', 'ASTON HOTEL', 'HARLEY-DAVIDSON', 'FRONT ONE HOTEL'].map((name, index) => (
                <div className="client-name" key={name}><span>{String(index + 1).padStart(2, '0')}</span><strong>{name}</strong></div>
              ))}
            </div>
            <div className="clients-footnote"><span>A FEW OF THE ORGANIZATIONS</span><span>AND OTHERS ALONG THE WAY ↗</span></div>
          </div>
        </section>

        <section className="studio" id="studio">
          <div className="section-line"><span>THE STUDIO</span><span>02</span></div>
          <div className="studio-content" data-reveal>
            <h2>Spaces that<br /><em>feel like yours.</em></h2>
            <div className="studio-note">
              <p>Citra Anugerah is an interior design and build studio creating thoughtful spaces shaped around the people who live in them.</p>
              <span>DESIGN · BUILD · DETAIL</span>
            </div>
          </div>
        </section>

        <footer id="contact">
          <div className="section-line"><span>START A PROJECT</span><span>03</span></div>
          <div className="footer-main">
            <h2>Let's make<br /><em>space for it.</em></h2>
            <div className="contact-actions"><a className="contact-link" href="mailto:patrickpariury@gmail.com">EMAIL US <span>↗</span></a><a className="contact-link" href="https://wa.me/628970831136" target="_blank" rel="noreferrer">WHATSAPP <span>↗</span></a></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} CITRA ANUGERAH</span><a href="mailto:patrickpariury@gmail.com">PATRICKPARIURY@GMAIL.COM</a><a href="https://wa.me/628970831136" target="_blank" rel="noreferrer">+62 897-0831-1136</a><a href="#top">BACK TO TOP ↑</a></div>
        </footer>
      </main>

      {activeProject !== null && (
        <div className={`project-overlay${projectClosing ? ' project-overlay-closing' : ''}`} role="dialog" aria-modal="true" aria-label={projects[activeProject].title}>
          <div className="project-panel" onTouchStart={handlePanelTouchStart} onTouchEnd={handlePanelTouchEnd}>
            <div className="project-panel-top">
              <a className="panel-brand" href="#top">CA. <span>CITRA ANUGERAH</span></a>
              <button className="panel-close" onClick={() => closeProject()}>CLOSE <b>×</b></button>
            </div>
            <div className="project-detail-heading">
              <div>
                <span className="detail-eyebrow">PROJECT {projects[activeProject].id} / {projects.length.toString().padStart(2, '0')}</span>
                <h2>{projects[activeProject].title}</h2>
              </div>
              <p>{projects[activeProject].description}</p>
            </div>
            <div className="project-facts">
              <span>{projects[activeProject].category}</span>
              <span>{projects[activeProject].location}</span>
              <span>{projects[activeProject].year}</span>
              <span>{projects[activeProject].images.length} PHOTOGRAPHS</span>
            </div>
            <div className="detail-gallery">
              {projects[activeProject].images.map((photo, index) => (
                <figure className={index === 0 ? 'detail-photo detail-photo-lead' : 'detail-photo'} key={photo.src}>
                  <img src={`${base}images/${photo.src}`} alt={`${projects[activeProject].title} — ${photo.label}`} loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
                  <figcaption><span>{photo.label}</span><span>{String(index + 1).padStart(2, '0')} / {String(projects[activeProject].images.length).padStart(2, '0')}</span></figcaption>
                </figure>
              ))}
            </div>
            <div className="project-switch">
              <button onClick={() => setActiveProject((activeProject - 1 + projects.length) % projects.length)}>← PREVIOUS PROJECT</button>
              <button onClick={() => setActiveProject((activeProject + 1) % projects.length)}>NEXT PROJECT →</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
