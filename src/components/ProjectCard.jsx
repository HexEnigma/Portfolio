import { ArrowUpRight } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { useRef } from 'react';

export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null);

  const onMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.setProperty('--mx', `${x}%`);
    card.style.setProperty('--my', `${y}%`);
  };

  const techByGroup = project.tech.reduce((acc, t) => {
    if (!acc[t.group]) acc[t.group] = [];
    acc[t.group].push(t.name);
    return acc;
  }, {});

  return (
    <div
      ref={cardRef}
      className="project-card"
      onMouseMove={onMouseMove}
    >
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <span
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.62rem',
              color: '#2dd4bf',
              letterSpacing: '0.12em',
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.58rem',
                  padding: '0.15rem 0.5rem',
                  borderRadius: '4px',
                  background: 'rgba(45,212,191,0.06)',
                  border: '1px solid rgba(45,212,191,0.15)',
                  color: '#64748b',
                  letterSpacing: '0.08em',
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <h3 className="text-lg font-bold text-white mb-1 tracking-tight">{project.title}</h3>
        <p style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '0.75rem' }}>
          {project.tagline}
        </p>
        <p className="text-sm leading-relaxed mb-5" style={{ color: '#94a3b8' }}>
          {project.description}
        </p>

        {/* Tech */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map((t) => (
            <span key={t.name + t.group} className="tech-badge" style={{ fontSize: '0.65rem' }}>
              {t.name}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            paddingTop: '1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline py-1.5 px-3 text-xs group"
            aria-label={`View ${project.title} on GitHub`}
          >
            <FaGithub size={13} />
            GitHub
            <ArrowUpRight
              size={11}
              className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          {/* Feature count */}
          <span style={{ fontSize: '0.7rem', color: '#334155', fontFamily: 'JetBrains Mono, monospace' }}>
            {project.features.length} features
          </span>
        </div>
      </div>
    </div>
  );
}
