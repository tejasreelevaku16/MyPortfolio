import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowUpRight, Github, Linkedin, Mail,
  Terminal as TerminalIcon, Menu, X, Shield,
  Activity, Code2, Cpu
} from 'lucide-react';
import './styles.css';
import cyberHero from './assets/cyber-hero.png';

// Keep project descriptions aligned with features that are actually implemented.
const projects = [
  {
    id: 'SI-01',
    name: 'MiniSIEM',
    category: 'Cybersecurity / Personal Project',
    filter: 'Cybersecurity',
    status: 'In development',
    highlight: true,
    description: 'A Python-based security monitoring project focused on log handling, security alerts, and incident tracking, with a FastAPI backend and SQLite storage.',
    tags: ['Python', 'FastAPI', 'SQLite', 'Security Monitoring'],
    repo: 'https://github.com/tejasreelevaku16/miniSIEM'
  },
  {
    id: 'KD-02',
    name: 'Firewall Defender',
    category: 'KiroWeen / Cybersecurity Game',
    filter: 'Cybersecurity',
    status: 'Live Demo',
    highlight: true,
    description: 'An interactive cybersecurity game built around firewall defense, mission-based gameplay, and multiple difficulty levels to introduce security concepts.',
    tags: ['React', 'TypeScript', 'Vite', 'KiroWeen'],
    demo: 'https://firewell-defender.vercel.app/'
  },
  {
    id: 'BS-03',
    name: 'BrandShield AI',
    category: 'AI / CodeStar 30 Project',
    filter: 'AI',
    status: 'Live Demo',
    highlight: true,
    description: 'An AI-based application focused on evidence-backed brand claim review. Built as a team project for the CodeStar 30 competition.',
    tags: ['AI', 'CodeStar 30', 'Team AETHORA'],
    demo: 'https://brand-shield-ai-ruby.vercel.app/'
  },
  {
    id: 'AI-04',
    name: 'Leo',
    category: 'AI Project',
    filter: 'AI',
    status: 'Ongoing improvements',
    description: 'An AI assistant project that I am continuing to improve. More implementation details will be added as the project develops.',
    tags: ['AI', 'In progress']
  },
  {
    id: 'SIH-05',
    name: 'Skill Tracker',
    category: 'Hackathon / SIH',
    filter: 'Hackathons',
    status: 'Live Demo',
    description: 'A project associated with Smart India Hackathon. Visit the deployment to explore its current implementation.',
    tags: ['SIH'],
    demo: 'https://skill-tracker-tech.vercel.app/admin'
  },
  {
    id: 'SIH-06',
    name: 'Forecast',
    category: 'Hackathon / SIH',
    filter: 'Hackathons',
    status: 'Live Demo',
    description: 'A project associated with Smart India Hackathon. Visit the deployment to explore its current implementation.',
    tags: ['SIH'],
    demo: 'https://forecast-4.onrender.com'
  },
  {
    id: 'SYS-07',
    name: 'Shellforge',
    category: 'Systems / C',
    filter: 'Systems',
    status: 'Source showcase',
    description: 'A Unix-style shell project written in C, exploring command execution and core shell functionality.',
    tags: ['C', 'Shell', 'Systems']
  }
];

const skills = {
  'Programming': ['Python', 'Java'],
  'Cybersecurity & Systems': ['Linux', 'Networking Fundamentals', 'Cybersecurity Fundamentals', 'Shell Scripting'],
  'AI & Data': ['Artificial Intelligence Concepts', 'Machine Learning Fundamentals', 'Data Analysis'],
  'Tools & Development': ['Git', 'GitHub', 'Ubuntu', 'FastAPI', 'SQLite', 'VS Code']
};

const certs = [
  {
    group: 'Cybersecurity',
    items: [
      'Cisco — Introduction to Cybersecurity',
      'Google — Foundations of Cybersecurity',
      'Google — Play It Safe: Manage Security Risks'
    ]
  },
  {
    group: 'Linux & Systems',
    items: [
      'IBM — Hands-on Introduction to Linux Commands and Shell Scripting',
      'BITS Pilani — Operating Systems',
      'Google / Coursera — Linux coursework'
    ]
  },
  {
    group: 'AI & Generative AI',
    items: ['IIT Guwahati — From Tokens to Transformers: GenAI × LLM Mastery']
  },
  {
    group: 'Practical Learning',
    items: [
      'TryHackMe — Hands-on cybersecurity learning',
      'Hack The Box — Hands-on cybersecurity learning'
    ]
  }
];

const commands = {
  help: 'Commands available:\n  about       Learn about me\n  projects    Explore my projects\n  skills      View technical skills\n  achievements View milestones\n  resume      Open my resume\n  github      Open my GitHub profile\n  linkedin    Open my LinkedIn profile\n  contact     Contact information\n  whoami      A developer easter egg\n  clear       Clear the terminal',
  about: 'Teja Sree Levaku — 2nd-year B.Tech CSE student exploring AI and cybersecurity. I learn by experimenting, solving technical problems, and building projects.',
  projects: 'Featured projects: MiniSIEM · Firewall Defender · BrandShield AI. Other projects: Leo · Skill Tracker · Forecast · Shellforge. Explore the Projects section for demos and source links.',
  skills: 'Python · Java · C · Linux · Networking Fundamentals · Cybersecurity Fundamentals · Log Analysis · Shell Scripting · AI Fundamentals · Git · GitHub · FastAPI · SQLite',
  achievements: 'Naukri Campus Young Turks 2026: Certificate of Merit, 98.16 percentile. CodeStar 30: Team Leader, Team AETHORA. Smart India Hackathon: institutional internal-round participation/qualification.',
  resume: 'Opening resume PDF: /Teja-Sree-Levaku-Resume.pdf',
  github: 'GitHub: github.com/tejasreelevaku16',
  linkedin: 'LinkedIn: linkedin.com/in/teja-sree-levaku-890549375',
  contact: 'Email: tejasreelevaku16@gmail.com\nLinkedIn: linkedin.com/in/teja-sree-levaku-890549375',
  whoami: 'Curious by default. Building, breaking, learning, and rebuilding. ✦'
};

function NetworkBackdrop() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, points = [], raf;
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const n = Math.min(62, Math.floor(w / 24));
      points = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22
      }));
    };
    resize();
    window.addEventListener('resize', resize);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      points.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      });
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i], b = points[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 135) {
            ctx.strokeStyle = `rgba(49,156,224,${(1 - d / 135) * 0.12})`;
            ctx.lineWidth = 0.6;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      points.forEach(p => {
        ctx.fillStyle = 'rgba(91,190,255,.38)';
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2); ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} className="network" aria-hidden="true" />;
}

function Terminal({ onClose }) {
  const [history, setHistory] = useState([{ type: 'out', text: 'TEJA // PORTFOLIO TERMINAL v1.0\nType help to see available commands.' }]);
  const [value, setValue] = useState('');
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [history]);
  const submit = (e) => {
    e.preventDefault();
    const raw = value.trim(), cmd = raw.toLowerCase();
    if (!raw) return;
    if (cmd === 'clear') { setHistory([]); setValue(''); return; }
    const output = commands[cmd] || `Command not found: ${cmd}. Type help to see available commands.`;
    setHistory(h => [...h, { type: 'in', text: raw }, { type: 'out', text: output }]);
    setValue('');
  };
  return (
    <div className="terminal-wrap" role="dialog" aria-label="Interactive portfolio terminal">
      <div className="term-top"><div className="dots"><i/><i/><i/></div><span>visitor@tejasree — terminal</span><button onClick={onClose} aria-label="Close terminal"><X size={16}/></button></div>
      <div className="term-body">
        {history.map((line, i) => <div key={i} className={line.type === 'in' ? 'term-input' : 'term-output'}>{line.type === 'in' ? `visitor@tejasree:~$ ${line.text}` : line.text}</div>)}
        <form onSubmit={submit} className="term-form"><label>visitor@tejasree:~$</label><input autoFocus value={value} onChange={e => setValue(e.target.value)} aria-label="Terminal command" spellCheck="false"/><span className="cursor"/></form>
        <div ref={endRef}/>
      </div>
    </div>
  );
}

function App() {
  const [terminal, setTerminal] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [filter, setFilter] = useState('All Projects');
  const filters = ['All Projects', 'AI', 'Cybersecurity', 'Systems', 'Hackathons'];
  const shown = projects.filter(p => filter === 'All Projects' || p.filter === filter);
  const navItems = ['About', 'Skills', 'Projects', 'Achievements', 'Certifications', 'Journey', 'Contact'];
  useEffect(() => {
    const onKey = e => {
      if (e.key.toLowerCase() === 't' && !e.ctrlKey && !e.metaKey && !e.altKey && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) setTerminal(v => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  const closeNav = () => setMobileNav(false);

  return <>
    <NetworkBackdrop/>
    <header className="topbar">
      <a className="brand" href="#home" onClick={closeNav}><span className="monogram">TS<span/></span><span className="brand-copy">TEJA SREE <small>LEVAKU</small></span></a>
      <nav className={mobileNav ? 'toplinks open' : 'toplinks'}>
        {navItems.map(s => <a key={s} href={`#${s.toLowerCase()}`} onClick={closeNav}>{s}</a>)}
        <button className="button primary nav-terminal" onClick={() => { setTerminal(true); closeNav(); }}><TerminalIcon size={15}/> <span>OPEN TERMINAL</span></button>
      </nav>
      <button className="mobile-toggle" onClick={() => setMobileNav(v => !v)} aria-label="Toggle menu">{mobileNav ? <X/> : <Menu/>}</button>
    </header>

    <main id="home">
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow"><span className="live-dot"/> B.TECH CSE <b>·</b> AI × CYBERSECURITY</p>
          <h1>Teja Sree <em>Levaku_</em></h1>
          <h2>Building at the intersection of <em>intelligence</em> and <strong>security.</strong></h2>
          <p className="intro">I'm Teja Sree, a second-year Computer Science student interested in Artificial Intelligence and Cybersecurity. I enjoy exploring technology, learning how systems work, and building projects that turn ideas into practical solutions.</p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore My Projects <ArrowUpRight size={17}/></a>
            <a className="button secondary" href="#about">About Me</a>
            <a className="resume-link" href="/Teja-Sree-Levaku-Resume.pdf" target="_blank" rel="noopener noreferrer">Resume PDF <ArrowUpRight size={15}/></a>
          </div>
          <div className="hero-foot"><span className="location-note">INDIA <b>·</b> STUDENT BUILDER</span></div>
        </div>
        <div className="hero-art">
          <img className="hero-image" src={cyberHero} alt="Hooded figure at a laptop in front of a glowing cybersecurity world map"/>
          <div className="orb-halo halo-one"/><div className="orb-halo halo-two"/>
          <div className="orb"><div className="orb-grid"/><div className="orb-latitude lat1"/><div className="orb-latitude lat2"/><div className="orb-longitude long1"/><div className="orb-longitude long2"/><div className="orb-core"/><span className="orb-node n1"/><span className="orb-node n2"/><span className="orb-node n3"/><span className="orb-node n4"/><span className="orb-node n5"/></div>
          <div className="mode-panel"><span><i/> CYBERSECURITY MODE</span><p>&gt; Monitoring...<br/>&gt; Learning...<br/>&gt; Building...</p></div>
          <div className="quote-panel"><b>“</b><span>Currently learning.<br/>Constantly building.<br/>Always exploring.</span></div>
          <div className="art-label label-a"><span className="label-line"/>SECURE SYSTEMS / 01</div>
          <div className="art-label label-b">NETWORK FIELD<br/><strong>CONNECTED · OBSERVE · LEARN</strong></div>
          <div className="radar"><div className="radar-ring r1"/><div className="radar-ring r2"/><div className="radar-ring r3"/><div className="radar-sweep"/><span className="radar-pip"/></div>
        </div>
      </section>

      <section className="section about" id="about">
        <div className="section-heading"><p className="eyebrow">01 / ABOUT</p><h2>A little about <em>what drives me.</em></h2></div>
        <div className="about-grid">
          <p className="about-lead">Curiosity is my starting point. <span>I want to understand what's happening underneath the surface.</span></p>
          <div className="about-text">
            <p>I am a second-year B.Tech CSE student at Koneru Lakshmaiah Education Foundation (KLEF), with an academic CGPA of 9.56. I am exploring Artificial Intelligence and Cybersecurity through coursework, hands-on practice, and technical projects.</p>
            <p>I enjoy learning by building: from security log monitoring with MiniSIEM to interactive cybersecurity gameplay with Firewall Defender and AI-focused project work with BrandShield AI.</p>
            <p>My long-term direction is to combine AI and Cybersecurity to build intelligent, practical, and useful systems.</p>
          </div>
        </div>
        <div className="about-tiles"><div><Shield size={18}/><span>Security-minded exploration</span></div><div><Cpu size={18}/><span>AI & emerging technology</span></div><div><Code2 size={18}/><span>Learning by building</span></div></div>
      </section>

      <section className="section skills" id="skills">
        <div className="section-heading"><p className="eyebrow">02 / TOOLKIT</p><h2>Tools I'm learning <em>to think with.</em></h2><p className="subhead">A growing toolkit, built through practice and exploration.</p></div>
        <div className="skills-grid">{Object.entries(skills).map(([group, items], i) => <div className="skill-group" key={group}><div className="skill-top"><span>0{i + 1}</span><h3>{group}</h3></div><div className="skill-tags">{items.map(s => <span key={s}>{s}</span>)}</div></div>)}</div>
      </section>

      <section className="section projects" id="projects">
        <div className="section-heading projects-heading"><div><p className="eyebrow">03 / PROJECT ARCHIVE</p><h2>Things I've <em>built.</em></h2><p className="subhead">Experiments, projects, and ideas made tangible.</p></div><div className="archive-count">FILES <b>{String(projects.length).padStart(2, '0')}</b><span>· SELECTED</span></div></div>
        <div className="filters">{filters.map(f => <button key={f} className={filter === f ? 'active' : ''} onClick={() => setFilter(f)} aria-pressed={filter === f}>{f}</button>)}</div>
        <div className="project-grid">
          {shown.map((p, idx) => <article className={`project ${p.highlight ? 'featured' : ''}`} key={p.id}>
            <div className="project-meta"><span className="project-id">FILE / {p.id}</span><span className={`status ${p.status === 'Live Demo' ? 'live' : ''}`}>{p.status === 'Live Demo' && <i/>}{p.status}</span></div>
            <div className="project-visual"><div className="visual-grid"/><div className="visual-mark">{p.filter === 'Cybersecurity' ? <Shield size={54} strokeWidth={1}/> : p.filter === 'Systems' ? <Code2 size={52} strokeWidth={1}/> : p.filter === 'Hackathons' ? <Activity size={52} strokeWidth={1}/> : <Cpu size={52} strokeWidth={1}/>}</div><span className="visual-index">{String(idx + 1).padStart(2, '0')} / {String(shown.length).padStart(2, '0')}</span><span className="visual-caption">PROJECT FILE — {p.filter.toUpperCase()}</span></div>
            <div className="project-content"><p className="project-category">{p.category}</p><h3>{p.name}</h3><p className="project-desc">{p.description}</p><div className="project-tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div><div className="project-links">{p.demo && <a href={p.demo} target="_blank" rel="noopener noreferrer">Live Demo <ArrowUpRight size={15}/></a>}{p.repo && <a href={p.repo} target="_blank" rel="noopener noreferrer">GitHub <Github size={15}/></a>}{!p.demo && !p.repo && <span className="link-placeholder">Project details evolving</span>}</div></div>
          </article>)}
        </div>
      </section>

      <section className="section achievements" id="achievements">
        <div className="section-heading"><p className="eyebrow">04 / MILESTONES</p><h2>Hackathons & <em>milestones.</em></h2></div>
        <div className="timeline">
          <div className="timeline-entry"><span className="timeline-dot bright"/><div className="timeline-date">RECOGNITION / 2026</div><h3>Naukri Campus Young Turks</h3><p>Received a Certificate of Merit with a 98.16 percentile.</p><span className="achievement-chip">98.16 PERCENTILE</span></div>
          <div className="timeline-entry"><span className="timeline-dot"/><div className="timeline-date">HACKATHON / CODESTAR 30</div><h3>BrandShield AI · Team AETHORA</h3><p>Participated as Team Leader of Team AETHORA and developed BrandShield AI for the CodeStar 30 competition.</p><span className="achievement-chip muted">TEAM LEADER</span></div>
          <div className="timeline-entry"><span className="timeline-dot"/><div className="timeline-date">SMART INDIA HACKATHON</div><h3>SIH Project Participation</h3><p>Worked on hackathon-associated projects including Skill Tracker and Forecast.</p><span className="achievement-chip muted">HACKATHON PROJECTS</span></div>
        </div>
      </section>

      <section className="section certifications" id="certifications">
        <div className="section-heading"><p className="eyebrow">05 / LEARNING RECORD</p><h2>Certifications & <em>learning.</em></h2><p className="subhead">Courses, credentials, and practical learning milestones.</p></div>
        <div className="cert-grid">{certs.map(c => <article className="cert-group" key={c.group}><div className="cert-head"><span>LEARNING CATEGORY</span><Activity size={16}/></div><h3>{c.group}</h3><ul>{c.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
      </section>

      <section className="section journey" id="journey">
        <div className="section-heading"><p className="eyebrow">06 / IN PROGRESS</p><h2>The journey is <em>still in progress.</em></h2></div>
        <div className="journey-list">{['Strengthening programming fundamentals','Learning Linux and operating systems','Developing networking fundamentals','Practicing cybersecurity hands-on','Exploring AI and Machine Learning','Building projects and participating in hackathons','Working toward cybersecurity internship opportunities'].map((item, i) => <div key={item} className="journey-item"><span>{String(i + 1).padStart(2, '0')}</span><p>{item}</p><span className="journey-marker">↗</span></div>)}</div>
      </section>

      <section className="section contact" id="contact">
        <div className="contact-panel"><div className="contact-orbit"><div/><div/><Shield size={44}/></div><div><p className="eyebrow">07 / CONTACT</p><h2>Let's build something <em>meaningful.</em></h2><p>I'm interested in learning, collaborating, and exploring opportunities in cybersecurity and AI.</p><div className="contact-links"><a href="https://github.com/tejasreelevaku16" target="_blank" rel="noopener noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={15}/></a><a href="https://www.linkedin.com/in/teja-sree-levaku-890549375/" target="_blank" rel="noopener noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={15}/></a><a href="mailto:tejasreelevaku16@gmail.com"><Mail size={17}/> tejasreelevaku16@gmail.com <ArrowUpRight size={15}/></a></div><small className="edit-note">Open to learning, collaboration, and connecting.</small></div></div>
      </section>
    </main>

    <footer className="footer"><a href="#home" className="brand footer-brand"><span className="monogram">TS<span/></span><span>TEJA SREE <small>LEVAKU</small></span></a><p>Built with curiosity. Driven by ideas. Always evolving.</p><span>© {new Date().getFullYear()} · TEJA SREE LEVAKU</span></footer>
    <button className="floating-terminal" onClick={() => setTerminal(true)} aria-label="Open terminal"><TerminalIcon size={18}/><span>OPEN TERMINAL</span></button>
    {terminal && <Terminal onClose={() => setTerminal(false)}/>}
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
