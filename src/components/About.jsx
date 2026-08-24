import { useEffect, useRef, useState } from 'react';
import { Layers, Database, Wifi, Shield } from 'lucide-react';

const stats = [
  {
    number: '01',
    label: 'Featured Full-Stack Project',
    icon: Layers,
    note: 'CoLab Studio',
  },
  {
    number: '03',
    label: 'Selected Projects',
    icon: Database,
    note: 'Across full-stack, backend & automation',
  },
  {
    number: '∞',
    label: 'Things Still To Learn',
    icon: Wifi,
    note: "That\u2019s the whole point",
  },
];

function StatCard({ stat, delay }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const Icon = stat.icon;

  return (
    <div
      ref={ref}
      className="glass-card rounded-xl p-5"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        transition: `opacity 0.5s ${delay}ms ease, transform 0.5s ${delay}ms ease`,
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <span
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '1.75rem',
            fontWeight: 800,
            color: '#2dd4bf',
            lineHeight: 1,
          }}
        >
          {stat.number}
        </span>
        <div
          style={{
            padding: '0.4rem',
            background: 'rgba(45,212,191,0.08)',
            borderRadius: '8px',
            color: '#2dd4bf',
          }}
        >
          <Icon size={16} />
        </div>
      </div>
      <p className="text-sm font-semibold text-slate-200 mb-1">{stat.label}</p>
      <p style={{ fontSize: '0.72rem', color: '#475569' }}>{stat.note}</p>
    </div>
  );
}

export default function About() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const interests = [
    'Backend Engineering',
    'REST API Development',
    'Database Design',
    'Real-Time Systems',
    'Software Architecture',
    'Automation',
    'Networking',
    'Cybersecurity',
  ];

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="section-label mb-4">About</div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-14 tracking-tight">
          A developer in progress.
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: bio */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
            }}
          >
            <p className="text-base leading-relaxed mb-5" style={{ color: '#94a3b8' }}>
              I'm a Computer Science &amp; Engineering student based in{' '}
              <span className="text-slate-300">Dhaka, Bangladesh</span>. My focus is on
              building practical software — understanding how the pieces fit together from
              the frontend all the way down to the database and infrastructure layer.
            </p>
            <p className="text-base leading-relaxed mb-5" style={{ color: '#94a3b8' }}>
              I work primarily with{' '}
              <span className="text-slate-300">Python, Django, and Django REST Framework</span>{' '}
              on the backend, and <span className="text-slate-300">React with Tailwind CSS</span>{' '}
              on the frontend. I've built projects with real-time infrastructure using Redis and
              WebSockets, relational databases with PostgreSQL and MySQL, and scripting/automation
              tools with Python and FFmpeg.
            </p>
            <p className="text-base leading-relaxed mb-8" style={{ color: '#94a3b8' }}>
              I'm early in my career — and I think that's worth being clear about. What I'm
              building toward is a strong foundation in both{' '}
              <span className="text-slate-300">full-stack engineering</span> and{' '}
              <span className="text-teal-400 font-medium">cybersecurity</span>. The software
              engineering work is how I learn to understand systems. The security interest is
              where I eventually want to go deeper.
            </p>

            {/* Interests */}
            <div>
              <p
                style={{
                  fontFamily: 'JetBrains Mono, monospace',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  color: '#475569',
                  marginBottom: '0.75rem',
                }}
              >
                AREAS OF INTEREST
              </p>
              <div className="flex flex-wrap gap-2">
                {interests.map((item) => (
                  <span key={item} className="tech-badge">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: stats */}
          <div className="flex flex-col gap-4">
            {stats.map((stat, i) => (
              <StatCard key={stat.label} stat={stat} delay={i * 100} />
            ))}

            {/* Location card */}
            <div
              className="glass-card rounded-xl p-4 flex items-center gap-3"
              style={{
                opacity: visible ? 1 : 0,
                transition: 'opacity 0.5s 400ms ease',
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '8px',
                  background: 'rgba(45,212,191,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#2dd4bf',
                  flexShrink: 0,
                }}
              >
                <Shield size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-200">Dhaka, Bangladesh</p>
                <p style={{ fontSize: '0.72rem', color: '#475569' }}>
                  Open to remote collaboration
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
