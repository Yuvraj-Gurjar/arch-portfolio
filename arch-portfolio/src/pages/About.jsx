import { useEffect, useRef, useState } from 'react';
import { about, skills } from '../data/portfolio';
import { generateProjectSVG } from '../assets/images/placeholders';
import './About.css';

function useInView(threshold = 0.1) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

export default function About() {
  const [heroRef, heroIn] = useInView(0.01);
  const [bioRef, bioIn] = useInView();
  const [skillsRef, skillsIn] = useInView();

  const portraitSVG = generateProjectSVG(7, '#141210', 'Portrait');

  return (
    <main className="about">
      {/* HEADER */}
      <section className="about-hero" ref={heroRef}>
        <div className={`about-hero-text ${heroIn ? 'visible' : ''}`}>
          <span className="section-label">About</span>
          <h1 className="about-title">
            <span>Architecture</span>
            <span className="italic">as inquiry.</span>
          </h1>
          <p className="about-subtitle">
            Designing spaces that remember where they come from.
          </p>
        </div>
        <div className={`about-hero-portrait ${heroIn ? 'visible' : ''}`}>
          <img src={portraitSVG} alt="Abhay Singh" />
          <div className="portrait-label mono">
            Abhay-Singh — B.Arch-2028
          </div>
        </div>
      </section>

      {/* BIO */}
      <section className="about-bio" ref={bioRef}>
        <div className={`bio-inner ${bioIn ? 'visible' : ''}`}>
          <div className="section-label">Biography</div>
          {about.bio.split('\n\n').map((para, i) => (
            <p key={i} className="bio-para">{para}</p>
          ))}

          <div className="bio-details">
            <div className="bio-detail">
              <span className="mono bio-detail-label">University</span>
              <span>{about.university}</span>
            </div>
            <div className="bio-detail">
              <span className="mono bio-detail-label">Year</span>
              <span>{about.year}</span>
            </div>
            <div className="bio-detail">
              <span className="mono bio-detail-label">Based in</span>
              <span>{about.contact.location}</span>
            </div>
          </div>
        </div>

        <div className={`bio-quote ${bioIn ? 'visible' : ''}`}>
          <blockquote>
            "Architecture is not about space and light and air, though of course it is about all these things. It is about how you move through a place, what you remember of it."
          </blockquote>
          <cite className="mono">— Peter Zumthor</cite>
        </div>
      </section>

      {/* SKILLS */}
      <section className="about-skills" ref={skillsRef}>
        <div className={`skills-inner ${skillsIn ? 'visible' : ''}`}>
          <div className="section-label">Competencies</div>
          <h2 className="skills-title">Tools & Skills</h2>
          <div className="skills-grid">
            {skills.map((skillGroup, i) => (
              <div key={skillGroup.category} className="skill-group" style={{ transitionDelay: `${i * 0.1}s` }}>
                <span className="skill-category mono">{skillGroup.category}</span>
                <ul className="skill-list">
                  {skillGroup.items.map(item => (
                    <li key={item} className="skill-item">
                      <span className="skill-dot" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION TIMELINE */}
      <section className="about-timeline">
        <div className="section-label" style={{ marginBottom: 40 }}>Education & Experience</div>
        {[
          { year: '2026–Present', title: 'B.Arch', org: 'Mnit Jaipur,', desc: 'Five-year undergraduate program. Focus on design studio, building technology, and architectural history.' },
          { year: 'Summer 2024', title: 'Internship', org: 'Sanjay Puri Architects, Mumbai', desc: 'Assisted on residential and hospitality projects. CAD documentation and physical model-making.' },
          { year: 'Summer 2025', title: 'Workshop', org: 'Auroville Earth Institute, Tamil Nadu', desc: 'Intensive workshop on compressed earth brick construction and vernacular building techniques.' },
          { year: '2026', title: 'Graduate Aptitude Test in Engineering (GATE)', org: 'National Level', desc: 'Secured 458 All India Rank.' },
        ].map((item, i) => (
          <div key={i} className="timeline-item">
            <span className="timeline-year mono">{item.year}</span>
            <div className="timeline-content">
              <div className="timeline-dot" />
              <div>
                <h3 className="timeline-title">{item.title}</h3>
                <p className="timeline-org mono">{item.org}</p>
                <p className="timeline-desc">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
