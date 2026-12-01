import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'

const projects = [
  { id: '01', title: 'Kamar Anak', category: 'Residential', image: `${import.meta.env.BASE_URL}images/kamar-anak.jpg` },
  { id: '02', title: 'Living Room', category: 'Residential', image: `${import.meta.env.BASE_URL}images/living-room.jpg` },
  { id: '03', title: 'Main Bedroom', category: 'Residential', image: `${import.meta.env.BASE_URL}images/main-bedroom.jpg` },
  { id: '04', title: 'Kitchen', category: 'Residential', image: `${import.meta.env.BASE_URL}images/kitchen.jpg` },
  { id: '05', title: 'Bathroom', category: 'Residential', image: `${import.meta.env.BASE_URL}images/bathroom.jpg` },
]

const nav = [
  ['Projects', '#projects'], ['Studio', '#studio'], ['Services', '#services'], ['Process', '#process']
]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="arrow">{diagonal ? '↗' : '→'}</span>
}

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    const onKey = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { document.body.classList.remove('menu-open'); window.removeEventListener('keydown', onKey) }
  }, [open])
  return <>
    <header className={`header ${scrolled || open ? 'header--scrolled' : ''}`}>
      <a className="wordmark" href="#top" onClick={() => setOpen(false)}><span className="mark-symbol">C.</span><span>CITRA ANUGERAH<small>INTERIOR · CONTRACTOR</small></span></a>
      <div className="header-right"><span className="availability"><i/> Semarang, Indonesia</span><button className="menu-toggle" aria-expanded={open} onClick={() => setOpen(v => !v)}>{open ? 'Close' : 'Menu'} <b>{open ? '×' : '+'}</b></button></div>
    </header>
    <div className={`menu-panel ${open ? 'menu-panel--open' : ''}`} aria-hidden={!open} inert={!open}>
      <div className="menu-panel-inner">
        <p className="eyebrow">Explore the studio</p>
        <nav>{nav.map(([label, href], i) => <a key={href} href={href} onClick={() => setOpen(false)}><span>0{i+1}</span>{label}<Arrow diagonal/></a>)}</nav>
        <div className="menu-bottom"><span>Thoughtful spaces. Considered living.</span><a href="#contact">Start a conversation <Arrow/></a></div>
      </div>
    </div>
  </>
}

function Hero() {
  const [active, setActive] = useState(1)
  const current = projects[active]
  return <section className="hero" id="top">
    <div className="hero-image" key={current.id} style={{ backgroundImage: `url("${current.image}")` }}/>
    <div className="hero-topline"><span>INTERIOR DESIGN & BUILD</span><span>EST. / SEMARANG</span></div>
    <div className="hero-content">
      <p className="eyebrow eyebrow-light">Spaces made meaningful</p>
      <h1>More than<br/>just <em>space.</em></h1>
      <div className="hero-bottom">
        <p>We shape considered interiors<br/>for the way you live.</p>
        <a className="circle-link" href="#projects" aria-label="Explore projects"><Arrow diagonal/></a>
      </div>
    </div>
    <div className="hero-index"><span>SELECTED SPACE</span><span>{current.title}</span><span>{String(active+1).padStart(2,'0')} / {String(projects.length).padStart(2,'0')}</span></div>
    <div className="hero-pager">{projects.map((p,i)=><button key={p.id} className={i===active?'is-active':''} onClick={()=>setActive(i)} aria-label={`Show ${p.title}`}><span>{p.id}</span></button>)}</div>
  </section>
}

function SectionIntro({ kicker, title, note }) {
  return <div className="section-intro"><div><p className="eyebrow">{kicker}</p><h2>{title}</h2></div>{note && <p className="intro-note">{note}</p>}</div>
}

function Projects() {
  const [filter,setFilter] = useState('All')
  const [selected,setSelected] = useState(null)
  const filtered = useMemo(()=>projects.filter(p=>filter==='All'||p.category===filter),[filter])
  useEffect(()=> {
    const onKey=e=>e.key==='Escape'&&setSelected(null)
    window.addEventListener('keydown',onKey); return ()=>window.removeEventListener('keydown',onKey)
  },[])
  return <section className="projects section-pad" id="projects">
    <div className="wrap">
      <SectionIntro kicker="A selection of spaces" title={<>Made to be<br/><em>lived in.</em></>} note="A growing collection of spaces, details and ideas. Each project begins with listening."/>
      <div className="project-toolbar"><span>SELECTED WORKS <b>— {projects.length} SPACES</b></span><div className="filters">{['All','Residential'].map(f=><button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
      <div className="project-grid">
        {filtered.map((p,i)=><button className={`project-card project-card--${i%2===0?'tall':'wide'}`} key={p.id} onClick={()=>setSelected(p)}>
          <span className="project-photo"><img src={p.image} alt={`${p.title} interior`} loading="lazy"/><span className="photo-open"><Arrow diagonal/></span></span>
          <span className="project-meta"><span><small>{p.id} / {p.category}</small><strong>{p.title}</strong></span><span className="project-view">View project <Arrow diagonal/></span></span>
        </button>)}
      </div>
      <p className="portfolio-note">More spaces, stories and details coming soon.</p>
    </div>
    {selected && <div className="lightbox" role="dialog" aria-modal="true" aria-label={selected.title} onClick={()=>setSelected(null)}><button className="lightbox-close" autoFocus onClick={()=>setSelected(null)}>Close ×</button><img src={selected.image} alt={selected.title} onClick={e=>e.stopPropagation()}/><div onClick={e=>e.stopPropagation()}><small>{selected.category} · Selected space</small><h3>{selected.title}</h3></div></div>}
  </section>
}

function Studio() {
  return <section className="studio section-pad" id="studio">
    <div className="wrap studio-layout">
      <div className="studio-heading"><p className="eyebrow">01 — The studio</p><h2>Good spaces<br/>start with <em>people.</em></h2><span className="studio-stamp" aria-hidden="true">CA<br/>—<br/>STUDIO</span></div>
      <div className="studio-copy"><p className="studio-lead">A space should feel as good as it looks — and work as beautifully as it feels.</p><p>Citra Anugerah is an interior and contractor studio based in Semarang, Indonesia. We approach every space by understanding the people who live, work and gather in it.</p><p>From the first conversation to the finishing details, our focus is on creating thoughtful environments that feel personal, purposeful and made to last.</p><a className="text-link" href="#services">Get to know our approach <Arrow/></a></div>
    </div>
  </section>
}

const services = [
  ['01','Interior design','From spatial planning and design direction to the details that make a room feel like yours.'],
  ['02','Build & renovation','Thoughtful execution, material coordination and on-site work from concept to completion.'],
  ['03','Consultation','A considered starting point for ideas, spaces and the possibilities in between.']
]
function Services() {
  return <section className="services section-pad" id="services"><div className="wrap">
    <SectionIntro kicker="02 — What we do" title={<>From first thought<br/>to <em>finished space.</em></>} note="A connected approach to designing and bringing spaces to life."/>
    <div className="service-list">{services.map(([n,t,d])=><article className="service-row" key={n}><span className="service-number">{n}</span><h3>{t}</h3><p>{d}</p><span className="service-arrow"><Arrow diagonal/></span></article>)}</div>
  </div></section>
}

const steps = [
  ['01','Discover','We start by understanding your space, needs, references and priorities.'],
  ['02','Define','We shape the direction, scope and proposal together before moving forward.'],
  ['03','Design','Ideas become a considered concept, material palette and working details.'],
  ['04','Deliver','The space takes shape through coordinated execution and careful finishing.']
]
function Process() {
  return <section className="process section-pad" id="process"><div className="wrap">
    <SectionIntro kicker="03 — The approach" title={<>A clear path,<br/><em>thoughtfully made.</em></>} note="Every project is different. Our process keeps the conversation clear from beginning to end."/>
    <div className="process-grid">{steps.map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
  </div></section>
}

function Contact() {
  return <section className="contact section-pad" id="contact"><div className="wrap contact-inner"><p className="eyebrow eyebrow-light">04 — Start a conversation</p><h2>Have a space<br/>in <em>mind?</em></h2><p>Tell us a little about what you're imagining. We'd love to hear about it.</p><a className="contact-link" href="mailto:hello@citraanugerah.co.id">Let's talk <Arrow diagonal/></a><span className="contact-orbit" aria-hidden="true">C.</span></div></section>
}

function Footer() {
  return <footer className="footer"><div className="wrap"><div className="footer-main"><a className="footer-brand" href="#top">CITRA<br/><em>ANUGERAH.</em></a><div><small>FIND YOUR WAY</small>{nav.map(([l,h])=><a href={h} key={h}>{l}</a>)}</div><div><small>COME SAY HELLO</small><p>Semarang<br/>Central Java, Indonesia</p><a href="mailto:hello@citraanugerah.co.id">Email the studio <Arrow diagonal/></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Citra Anugerah</span><span>INTERIOR · CONTRACTOR STUDIO</span><a href="#top">Back to top ↑</a></div></div></footer>
}

function App() {
  return <><Header/><main><Hero/><Projects/><Studio/><Services/><Process/><Contact/></main><Footer/></>
}

createRoot(document.getElementById('root')).render(<App/>)
