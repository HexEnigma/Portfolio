import { useState, useEffect, useRef } from 'react';
import { projects, filterTabs } from '../data/projects';
import ProjectCard from './ProjectCard';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const nonFeatured = projects.filter((p) => !p.featured);

  const filtered = activeFilter === 'All'
    ? nonFeatured
    : nonFeatured.filter((p) => p.tags.includes(activeFilter));

  return (
    <section className="pb-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Filter bar */}
        <div
          className="flex items-center gap-2 mb-8 flex-wrap"
          role="tablist"
          aria-label="Filter projects"
          style={{
            opacity: visible ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
        >
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.65rem',
              color: '#475569',
              letterSpacing: '0.12em',
              marginRight: '0.5rem',
            }}
          >
            FILTER:
          </span>
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              role="tab"
              aria-selected={activeFilter === tab}
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.7rem',
                padding: '0.35rem 0.85rem',
                borderRadius: '6px',
                border: `1px solid ${activeFilter === tab ? 'rgba(45,212,191,0.35)' : 'rgba(255,255,255,0.07)'}`,
                background: activeFilter === tab ? 'rgba(45,212,191,0.1)' : 'transparent',
                color: activeFilter === tab ? '#2dd4bf' : '#64748b',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                letterSpacing: '0.05em',
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-4">
          {filtered.map((project, i) => (
            <div
              key={project.id}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.5s ${i * 100}ms ease, transform 0.5s ${i * 100}ms ease`,
              }}
            >
              <ProjectCard project={project} index={i} />
            </div>
          ))}

          {filtered.length === 0 && (
            <div
              className="col-span-2 text-center py-12"
              style={{ color: '#475569', fontFamily: 'JetBrains Mono, monospace', fontSize: '0.8rem' }}
            >
              No projects match this filter.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
