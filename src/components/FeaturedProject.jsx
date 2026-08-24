import { useState, useEffect, useRef } from 'react';
import { GitFork, ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';

// Mini architecture diagram SVG
function ArchDiagram() {
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setLit((l) => (l + 1) % 5), 1200);
    return () => clearInterval(id);
  }, []);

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
          {[
            { label: 'React', i: 0 },
            { label: 'Axios', i: 1 },
            { label: 'Django REST', i: 2 },
            { label: 'PostgreSQL', i: 3 },
          ].map(({ label, i }, idx, arr) => (
            <div key={label} className="flex flex-col items-center w-full">
              <div style={nodeStyle(i)}>{label}</div>
              {idx < arr.length - 1 && <div style={lineStyle} />}
            </div>
          ))}
        </div>

        {/* Separator */}
        <div style={{ width: 1, background: 'rgba(255,255,255,0.05)' }} />

        {/* Realtime */}
        <div className="flex-1 flex flex-col items-center gap-0">
          <div
            style={{
              fontSize: '0.55rem',
              fontFamily: 'JetBrains Mono, monospace',
              color: '#475569',
              marginBottom: '0.5rem',
            }}
          >
            REALTIME
          </div>
          {[
            { label: 'WebSocket', i: 4 },
            { label: 'Redis', i: 5 },
          ].map(({ label, i }, idx, arr) => (
            <div key={label} className="flex flex-col items-center w-full">
              <div style={nodeStyle(i % 5)}>{label}</div>
              {idx < arr.length - 1 && <div style={lineStyle} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const techGroups = [
  { group: 'Frontend', items: ['React', 'Tailwind CSS', 'Zustand', 'React Flow', 'Monaco Editor', 'Axios'] },
  { group: 'Backend', items: ['Django REST Framework', 'JWT Auth', 'WebSockets'] },
  { group: 'Infrastructure', items: ['PostgreSQL', 'Redis'] },
];

const features = [
  'Collaborative workspace management',
  'Database schema design & visualization',
  'System architecture & diagram editor',
  'Real-time text communication channels',
  'Real-time voice communication',
  'JWT authentication system',
  'Redis-powered real-time infrastructure',
  'Responsive frontend interface',
];

export default function FeaturedProject() {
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
    <section
      id="projects"
      className="py-24 px-6"
      ref={ref}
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

        {/* Featured card */}
        <div
          className="glass-card rounded-2xl overflow-hidden teal-glow"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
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
                {/* Label */}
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
                  FEATURED / FULL-STACK
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 tracking-tight">
                  CoLab Studio
                </h3>
                <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '1.25rem' }}>
                  Collaborative software development workspace
                </p>
                <p className="text-sm leading-relaxed mb-6" style={{ color: '#94a3b8' }}>
                  A full-stack collaborative workspace built to consolidate project organization,
                  database schema visualization, system design diagramming, documentation,
                  and real-time team communication into a single environment. Built as a
                  personal learning project exploring complex full-stack architecture.
                </p>

                {/* Tech groups */}
                <div className="flex flex-col gap-3 mb-6">
                  {techGroups.map((group) => (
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

                {/* GitHub button */}
                <a
                  href="https://github.com/HexEnigma/CoLab_Studio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary inline-flex"
                >
                  <GitFork size={15} />
                  View on GitHub
                  <ArrowUpRight size={13} />
                </a>
              </div>

              {/* Right */}
              <div className="flex flex-col gap-4">
                <ArchDiagram />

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
                      FEATURES ({features.length})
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
                      {features.map((f) => (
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
      </div>
    </section>
  );
}
