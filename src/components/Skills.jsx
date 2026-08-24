import { useState, useEffect, useRef } from 'react';
import { skillCategories } from '../data/skills';

function SkillChip({ name, level }) {
  const [hovered, setHovered] = useState(false);

  const levelColor = {
    primary: '#2dd4bf',
    secondary: '#64748b',
    interest: '#6366f1',
  };

  return (
    <div
      className="skill-card flex items-center gap-2"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        borderColor: hovered
          ? level === 'interest'
            ? 'rgba(99,102,241,0.4)'
            : 'rgba(45,212,191,0.35)'
          : 'rgba(255,255,255,0.07)',
      }}
    >
      {/* Small dot indicating level */}
      <div
        style={{
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: levelColor[level] || levelColor.secondary,
          boxShadow: hovered ? `0 0 8px ${levelColor[level]}` : 'none',
          transition: 'box-shadow 0.25s ease',
          flexShrink: 0,
        }}
      />
      <span
        style={{
          fontSize: '0.8rem',
          fontWeight: 500,
          color: hovered ? '#e2e8f0' : '#94a3b8',
          transition: 'color 0.25s ease',
          fontFamily: level === 'interest' ? 'JetBrains Mono, monospace' : 'Inter, sans-serif',
        }}
      >
        {name}
      </span>
    </div>
  );
}

function CategoryPanel({ category, delay }) {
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

  return (
    <div
      ref={ref}
      className="glass-card rounded-xl p-5"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: `opacity 0.5s ${delay}ms ease, transform 0.5s ${delay}ms ease`,
      }}
    >
      <p
        style={{
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: '0.62rem',
          letterSpacing: '0.18em',
          color: '#2dd4bf',
          marginBottom: '1rem',
        }}
      >
        {category.label.toUpperCase()}
      </p>
      <div className="flex flex-col gap-2">
        {category.skills.map((skill) => (
          <SkillChip key={skill.name} name={skill.name} level={skill.level} />
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="section-label mb-4">Skills</div>
        <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            What I work with.
          </h2>
          <div className="flex gap-4 text-xs" style={{ color: '#475569', fontFamily: 'JetBrains Mono, monospace' }}>
            <span className="flex items-center gap-1.5">
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#2dd4bf', display: 'inline-block' }} />
              Active use
            </span>
            <span className="flex items-center gap-1.5">
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#64748b', display: 'inline-block' }} />
              Familiar
            </span>
            <span className="flex items-center gap-1.5">
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#6366f1', display: 'inline-block' }} />
              Pursuing
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillCategories.map((cat, i) => (
            <CategoryPanel key={cat.id} category={cat} delay={i * 60} />
          ))}
        </div>
      </div>
    </section>
  );
}
