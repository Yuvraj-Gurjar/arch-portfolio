import { useParams, useNavigate } from 'react-router-dom';
import { projects } from '../data/portfolio';
import { generateProjectSVG } from '../assets/images/placeholders';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === parseInt(id));
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];

  if (!project) return <div style={{ padding: '200px 80px', color: 'var(--text-secondary)' }}>Project not found.</div>;

  const mainImg = generateProjectSVG(project.id, project.color, project.title);
  const img2 = generateProjectSVG(project.id + 1, project.color, project.title + ' — Detail');
  const img3 = generateProjectSVG(project.id + 2, project.color, project.title + ' — Section');

  return (
    <main className="project-detail">
      {/* HERO */}
      <section className="pd-hero">
        <button className="pd-back" onClick={() => navigate(-1)}>
          ← Back to Work
        </button>
        <div className="pd-hero-meta">
          <span className="section-label">{project.category}</span>
          <h1 className="pd-title">{project.title}</h1>
          <div className="pd-info-row">
            <span className="pd-info-item mono">{project.year}</span>
            <span className="pd-info-divider" />
            <span className="pd-info-item mono">{project.location}</span>
          </div>
        </div>
        <div className="pd-hero-image">
          <img src={mainImg} alt={project.title} />
        </div>
      </section>

      {/* DESCRIPTION */}
      <section className="pd-content">
        <div className="pd-description">
          <div className="section-label">Project Brief</div>
          <p className="pd-desc-text">{project.description}</p>
          <div className="pd-tags">
            {project.tags.map(tag => (
              <span key={tag} className="pd-tag mono">{tag}</span>
            ))}
          </div>
        </div>

        <div className="pd-sidebar">
          <div className="pd-sidebar-item">
            <span className="mono pd-sidebar-label">Year</span>
            <span className="pd-sidebar-value">{project.year}</span>
          </div>
          <div className="pd-sidebar-item">
            <span className="mono pd-sidebar-label">Location</span>
            <span className="pd-sidebar-value">{project.location}</span>
          </div>
          <div className="pd-sidebar-item">
            <span className="mono pd-sidebar-label">Program</span>
            <span className="pd-sidebar-value">{project.category}</span>
          </div>
          <div className="pd-sidebar-item">
            <span className="mono pd-sidebar-label">Type</span>
            <span className="pd-sidebar-value">Academic Project</span>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="pd-gallery">
        <div className="section-label" style={{ padding: '0 80px', marginBottom: '32px' }}>Documentation</div>
        <div className="pd-gallery-grid">
          <div className="pd-gallery-item large">
            <img src={img2} alt="Project detail" />
            <span className="pd-gallery-caption mono">Floor Plan — Ground Level</span>
          </div>
          <div className="pd-gallery-item">
            <img src={img3} alt="Section" />
            <span className="pd-gallery-caption mono">Section A-A</span>
          </div>
          <div className="pd-gallery-item">
            <img src={mainImg} alt="Elevation" />
            <span className="pd-gallery-caption mono">East Elevation</span>
          </div>
        </div>
      </section>

      {/* PROCESS NOTES */}
      <section className="pd-process">
        <div className="pd-process-inner">
          <div className="section-label">Design Process</div>
          <h2 className="pd-process-title">From Sketch to Proposal</h2>
          <div className="pd-process-steps">
            {['Site Analysis', 'Concept Development', 'Schematic Design', 'Design Development', 'Final Presentation'].map((step, i) => (
              <div key={step} className="pd-step">
                <span className="pd-step-num mono">{String(i + 1).padStart(2, '0')}</span>
                <span className="pd-step-name">{step}</span>
                <div className="pd-step-bar">
                  <div className="pd-step-fill" style={{ width: `${100 - i * 12}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NEXT PROJECT */}
      <section className="pd-next" onClick={() => navigate(`/project/${nextProject.id}`)}>
        <div className="pd-next-label mono">Next Project</div>
        <div className="pd-next-title">{nextProject.title}</div>
        <div className="pd-next-arrow">→</div>
        <div className="pd-next-bg">
          <img src={generateProjectSVG(nextProject.id, nextProject.color, nextProject.title)} alt="" />
        </div>
      </section>
    </main>
  );
}
