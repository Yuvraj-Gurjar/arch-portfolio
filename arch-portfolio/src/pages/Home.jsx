import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { projects } from '../data/portfolio';
import { generateProjectSVG, heroSVG } from '../assets/images/placeholders';
import './Home.css';

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

function ProjectCard({ project, index }) {
  const navigate = useNavigate();
  const [ref, inView] = useInView();
  const imgSrc = generateProjectSVG(project.id, project.color, project.title);

  return (
    <div
      ref={ref}
      className={`project-card ${inView ? 'visible' : ''} ${project.featured ? 'featured' : ''}`}
      style={{ transitionDelay: `${index * 0.08}s` }}
      onClick={() => navigate(`/project/${project.id}`)}
      data-hover
    >
      <div className="card-image-wrap">
        <img src={imgSrc} alt={project.title} className="card-image" />
        <div className="card-overlay">
          <span className="card-view-label mono">View Project →</span>
        </div>
      </div>
      <div className="card-meta">
        <div className="card-meta-top">
          <span className="mono card-category">{project.category}</span>
          <span className="mono card-year">{project.year}</span>
        </div>
        <h3 className="card-title">{project.title}</h3>
        <p className="card-location mono">{project.location}</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [heroRef, heroInView] = useInView(0.01);
  const [workRef, workInView] = useInView(0.05);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <main className="home">
      {/* HERO */}
      <section className="hero" ref={heroRef}>
        <div className="hero-bg">
          <img src={heroSVG} alt="" className="hero-drawing" />
        </div>

        <div className={`hero-content ${heroInView ? 'visible' : ''}`}>
          <div className="hero-label section-label animate-fadeUp delay-1">
            Portfolio 2024 — Architecture
          </div>
          <h1 className="hero-title animate-fadeUp delay-2">
            <span className="hero-title-line">Space is the</span>
            <span className="hero-title-line italic">medium,</span>
            <span className="hero-title-line">light the material.</span>
          </h1>
          <p className="hero-desc animate-fadeUp delay-3">
            Abhay Singh — 3th Year B.Arch student exploring the boundaries
            of climate-responsive and culturally embedded architecture.
          </p>
          <div className="hero-actions animate-fadeUp delay-4">
            <a href="#work" className="btn-primary">View Work</a>
            <a href="/about" className="btn-ghost">About Me</a>
          </div>
        </div>

        <div className="hero-scroll animate-fadeUp delay-5">
          <span className="mono">Scroll</span>
          <div className="scroll-line" />
        </div>

        <div className="hero-stats animate-fadeUp delay-4">
          <div className="stat">
            <span className="stat-num">06</span>
            <span className="mono stat-label">Projects</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">3th</span>
            <span className="mono stat-label">Year</span>
          </div>
          <div className="stat-divider" />
          <div className="stat">
            <span className="stat-num">MNIT Jaipur</span>
            <span className="mono stat-label">Jaipur</span>
          </div>
        </div>
      </section>

      {/* WORK */}
      <section className="work" id="work" ref={workRef}>
        <div className={`work-header ${workInView ? 'visible' : ''}`}>
          <div className="section-label">Selected Work</div>
          <h2 className="work-title">Projects</h2>
          <div className="work-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`filter-btn mono ${filter === cat ? 'active' : ''}`}
                onClick={() => setFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="projects-grid">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {['Architecture', 'Design', 'Materiality', 'Space', 'Light', 'Climate', 'Culture', 'Form'].map((w, i) => (
            <span key={i} className="marquee-item">
              {w} <span className="marquee-dot">◆</span>
            </span>
          ))}
          {['Architecture', 'Design', 'Materiality', 'Space', 'Light', 'Climate', 'Culture', 'Form'].map((w, i) => (
            <span key={`b-${i}`} className="marquee-item">
              {w} <span className="marquee-dot">◆</span>
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
