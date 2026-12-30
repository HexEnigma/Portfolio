import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Globe } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

const featuredProjects = [
  {
    id: 4,
    featuredLabel: 'FEATURED / FULL-STACK',
    title: 'HookRelay',
    tagline: 'Webhook delivery & event monitoring platform',
    description: [
      'A full-stack webhook management platform built to receive, inspect, monitor, and manage webhook events from external services. Features reliable event delivery, automatic retries, manual replay, real-time monitoring, and AI-powered diagnostics to help identify delivery failures and understand what went wrong.',
      'Built to explore backend engineering, event-driven architectures, asynchronous task processing, and reliable API design.',
    ],
    techGroups: [
      { group: 'Frontend', items: ['React', 'Tailwind CSS', 'TanStack Query', 'Recharts', 'Axios'] },
      { group: 'Backend', items: ['Python', 'Django REST Framework', 'Django', 'Celery', 'JWT Authentication'] },
      { group: 'Infrastructure', items: ['PostgreSQL', 'Redis', 'Docker'] },
    ],
    features: [
      'Unique webhook endpoints for external services',
      'Webhook event capture and inspection',
      'Automatic delivery retries',
      'Manual event replay',
      'Real-time event monitoring',
      'AI-powered failure diagnosis',
      'Built-in demo webhook destination',
      'API documentation with Swagger / OpenAPI',
    ],
    github: 'https://github.com/HexEnigma/Hookrelay',
    demo: 'https://hookrelay-he82.onrender.com/',
    arch: {
      main: ['React', 'REST API', 'Django REST Framework', 'PostgreSQL'],
      sides: [
        { label: 'ASYNC PROCESSING', nodes: ['Celery', 'Redis'] },
        { label: 'REALTIME', nodes: ['WebSockets'] },
      ],
    },
  },
  {
    id: 1,
    featuredLabel: 'FEATURED / FULL-STACK',
    title: 'CoLab Studio',
    tagline: 'Collaborative software development workspace',
    description: [
      'A full-stack collaborative workspace built to consolidate project organization, database schema visualization, system design diagramming, documentation, and real-time team communication into a single environment. Built as a personal learning project exploring complex full-stack architecture.',
    ],
    techGroups: [
      { group: 'Frontend', items: ['React', 'Tailwind CSS', 'Zustand', 'React Flow', 'Monaco Editor', 'Axios'] },
      { group: 'Backend', items: ['Django REST Framework', 'JWT Auth', 'WebSockets'] },
      { group: 'Infrastructure', items: ['PostgreSQL', 'Redis'] },
    ],
    features: [
      'Collaborative workspace management',
      'Database schema design & visualization',
      'System architecture & diagram editor',
      'Real-time text communication channels',
      'Real-time voice communication',
      'JWT authentication system',
      'Redis-powered real-time infrastructure',
      'Responsive frontend interface',
    ],
    github: 'https://github.com/HexEnigma/CoLab_Studio',
    demo: 'https://colab-studio-hw28.onrender.com',
    arch: {
      main: ['React', 'Axios', 'Django REST', 'PostgreSQL'],
      sides: [
        { label: 'REALTIME', nodes: ['WebSocket', 'Redis'] },
      ],
    },
  },
];

function ArchDiagram({ main, sides }) {
  const total = main.length + sides.reduce((n, s) => n + s.nodes.length, 0);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setLit((l) => (l + 1) % total), 1200);
    return () => clearInterval(id);
  }, [total]);

  const nodeStyle = (i) => ({
    fontSize: '0.6rem',
    fontFamily: 'JetBrains Mono, monospace',
    padding: '0.25rem 0.6rem',
    borderRadius: '5px',
    background: lit === i ? 'rgba(45,212,191,0.15)' : 'rgba(45,212,191,0.04)',
    border: `1px solid ${lit === i ? 'rgba(45,212,191,0.6)' : 'rgba(45,212,191,0.15)'}`,
    color: lit === i ? '#2dd4bf' : '#64748b',
    transition: 'all 0.4s ease',
    whiteSpace: 'nowrap',
    boxShadow: lit === i ? '0 0 12px rgba(45,212,191,0.15)' : 'none',
  });

  const lineStyle = {
    width: 1,
    height: 20,
    background: 'rgba(45,212,191,0.2)',
    margin: '0 auto',
  };

  let idx = 0;
  const mainNodes = main.map((label) => ({ label, i: idx++ }));
  const sideBlocks = sides.map((side) => ({
    label: side.label,
    nodes: side.nodes.map((label) => ({ label, i: idx++ })),
  }));

  return (
    <div
      style={{
        background: 'rgba(2,14,17,0.6)',
        border: '1px solid rgba(45,212,191,0.15)',
        borderRadius: '12px',
        padding: '1.25rem',
        width: '100%',
      }}
    >
      <p
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.58rem',
          color: '#475569',
          letterSpacing: '0.15em',
          marginBottom: '1rem',
        }}
      >
        ARCHITECTURE
      </p>

      <div className="flex gap-4">
        {/* Main stack */}
        <div className="flex-1 flex flex-col items-center gap-0">
          {mainNodes.map((node, k) => (
            <div key={node.label} className="flex flex-col items-center w-full">
              <div style={nodeStyle(node.i)}>{node.label}</div>
              {k < mainNodes.length - 1 && <div style={lineStyle} />}
            </div>
          ))}
        </div>

        {/* Separator */}
        <div style={{ width: 1, background: 'rgba(255,255,255,0.05)' }} />

        {/* Side blocks stacked vertically */}
        <div className="flex-1 flex flex-col items-center gap-4">
          {sideBlocks.map((block) => (
            <div key={block.label} className="flex flex-col items-center w-full">
              <div
                style={{
                  fontSize: '0.55rem',
                  fontFamily: 'JetBrains Mono, monospace',
                  color: '#475569',
                  marginBottom: '0.5rem',
                }}
              >
                {block.label}
              </div>
              {block.nodes.map((node, k) => (
                <div key={node.label} className="flex flex-col items-center w-full">
                  <div style={nodeStyle(node.i)}>{node.label}</div>
                  {k < block.nodes.length - 1 && <div style={lineStyle} />}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FeaturedCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);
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

  return (
    <div
      ref={ref}
      className="glass-card rounded-2xl overflow-hidden teal-glow"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(30px)',
        transition: `opacity 0.7s ${index * 120}ms ease, transform 0.7s ${index * 120}ms ease`,
        borderColor: 'rgba(45,212,191,0.15)',
      }}
    >
      {/* Top accent bar */}
      <div
        style={{
          height: 3,
          background: 'linear-gradient(90deg, #2dd4bf, rgba(45,212,191,0.2), transparent)',
        }}
      />

      <div className="p-8 lg:p-12">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left */}
          <div>
            <div
              className="inline-flex items-center gap-2 mb-4"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                fontSize: '0.62rem',
                letterSpacing: '0.15em',
                color: '#2dd4bf',
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  background: '#2dd4bf',
                  boxShadow: '0 0 8px rgba(45,212,191,0.8)',
                }}
              />
              {project.featuredLabel}
            </div>

            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">
              {project.title}
            </h3>
            <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
              {project.tagline}
            </p>

            <div className="mb-6">
              {project.description.map((para) => (
                <p
                  key={para}
                  className="text-sm leading-relaxed mb-4 last:mb-0"
                  style={{ color: '#94a3b8' }}
                >
                  {para}
                </p>
              ))}
            </div>

            {/* Tech groups */}
            <div className="flex flex-col gap-3 mb-6">
              {project.techGroups.map((group) => (
                <div key={group.group}>
                  <p
                    style={{
                      fontFamily: 'JetBrains Mono, monospace',
                      fontSize: '0.6rem',
                      color: '#475569',
                      letterSpacing: '0.12em',
                      marginBottom: '0.4rem',
                    }}
                  >
                    {group.group.toUpperCase()}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span key={item} className="tech-badge" style={{ fontSize: '0.65rem' }}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex"
              >
                <FaGithub size={15} />
                View on GitHub
                <ArrowUpRight size={13} />
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-demo inline-flex"
                >
                  <Globe size={15} />
                  Live Demo
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>

          {/* Right */}
          <div className="flex flex-col gap-4">
            <ArchDiagram main={project.arch.main} sides={project.arch.sides} />

            {/* Feature list (expandable) */}
            <div
              className="glass-card rounded-xl p-4"
              style={{ borderColor: 'rgba(45,212,191,0.1)' }}
            >
              <button
                className="w-full flex items-center justify-between bg-transparent border-0 text-left"
                onClick={() => setExpanded(!expanded)}
                aria-expanded={expanded}
              >
                <span
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.62rem',
                    letterSpacing: '0.15em',
                    color: '#64748b',
                  }}
                >
                  FEATURES ({project.features.length})
                </span>
                {expanded ? (
                  <ChevronUp size={14} color="#475569" />
                ) : (
                  <ChevronDown size={14} color="#475569" />
                )}
              </button>

              <div
                style={{
                  maxHeight: expanded ? '300px' : '0',
                  overflow: 'hidden',
                  transition: 'max-height 0.3s ease',
                }}
              >
                <ul className="mt-3 flex flex-col gap-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <span
                        style={{
                          width: 4,
                          height: 4,
                          borderRadius: '50%',
                          background: '#2dd4bf',
                          marginTop: '0.45rem',
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: '0.8rem', color: '#94a3b8' }}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedProject() {
  return (
    <section
      id="projects"
      className="py-24 px-6"
      style={{
        background:
          'linear-gradient(180deg, transparent 0%, rgba(10,70,76,0.06) 50%, transparent 100%)',
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="section-label mb-4">Featured Project</div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-14 tracking-tight">
          What I've been building.
        </h2>

        <div className="flex flex-col gap-8">
          {featuredProjects.map((project, i) => (
            <FeaturedCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}