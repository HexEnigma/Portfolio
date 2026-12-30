import { useEffect, useRef, useState } from 'react';
import { Compass } from 'lucide-react';

const focusAreas = [
  {
    title: 'Backend Engineering',
    desc: 'Designing APIs, building application logic, and developing reliable backend systems.',
    current: true,
  },
  {
    title: 'Full-Stack Development',
    desc: 'Building complete applications, connecting frontend experiences with backend services and databases.',
  },
  {
    title: 'System Design',
    desc: 'Understanding architecture, scalability, asynchronous processing, and communication between distributed components.',
  },
  {
    title: 'Software Infrastructure',
    desc: 'Exploring deployment, containerization, networking fundamentals, and the infrastructure that keeps applications running.',
  },
];

const longGameParas = [
  "I don't want to limit myself to knowing how to use a framework or write code that simply works.",
  'I want to understand the engineering behind the software: why systems are designed a certain way, how they behave under pressure, where bottlenecks emerge, and how they can be made more reliable and efficient.',
  'My approach is simple: build things, understand how they work, learn from what breaks, and make the next iteration better.',
];

export default function Cybersecurity() {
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
    <section
      id="cybersecurity"
      className="py-24 px-6"
      ref={ref}
      style={{
        background: 'linear-gradient(180deg, transparent, rgba(8,58,64,0.08), transparent)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Ambient glow */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%,-50%)',
          width: 600,
          height: 600,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(99,102,241,0.04), transparent 70%)',
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto relative">
        <div className="section-label mb-4" style={{ color: '#6366f1' }}>
          Direction
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
          Where I'm heading.
        </h2>
        <p className="text-sm mb-5 max-w-2xl" style={{ color: '#64748b', lineHeight: 1.7 }}>
          I'm working toward becoming a well-rounded software engineer, with a particular focus on backend and full-stack development.
        </p>
        <p className="text-sm mb-14 max-w-2xl" style={{ color: '#64748b', lineHeight: 1.7 }}>
          My interest lies in understanding how applications work beyond the interface: how data moves, how services communicate, how systems handle complexity, and how individual components come together to form reliable software.
        </p>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: focus areas */}
          <div
            className="flex flex-col gap-3"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s ease, transform 0.6s ease',
            }}
          >
            {focusAreas.map((area) => (
              <div
                key={area.title}
                className="glass-card rounded-xl p-5"
                style={{
                  borderColor: area.current ? 'rgba(99,102,241,0.35)' : 'rgba(255,255,255,0.07)',
                  boxShadow: area.current ? '0 0 30px rgba(99,102,241,0.06)' : 'none',
                }}
              >
                <div className="flex items-center justify-between gap-3 mb-1.5">
                  <h3 className="text-base font-semibold text-white tracking-tight">
                    {area.title}
                  </h3>
                  {area.current && (
                    <span
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.55rem',
                        letterSpacing: '0.1em',
                        color: '#818cf8',
                        background: 'rgba(99,102,241,0.1)',
                        border: '1px solid rgba(99,102,241,0.3)',
                        borderRadius: '4px',
                        padding: '0.18rem 0.45rem',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      CURRENT FOCUS
                    </span>
                  )}
                </div>
                <p style={{ fontSize: '0.8rem', color: '#64748b', lineHeight: 1.6 }}>
                  {area.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Right: The Long Game */}
          <div
            className="glass-card rounded-2xl p-7"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s 0.2s ease, transform 0.6s 0.2s ease',
              borderColor: 'rgba(99,102,241,0.15)',
              boxShadow: '0 0 40px rgba(99,102,241,0.05)',
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '10px',
                background: 'rgba(99,102,241,0.1)',
                border: '1px solid rgba(99,102,241,0.25)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '1.25rem',
                color: '#818cf8',
              }}
            >
              <Compass size={20} />
            </div>

            <h3 className="text-lg font-bold text-white mb-4 tracking-tight">
              The Long Game
            </h3>
            {longGameParas.map((para) => (
              <p
                key={para}
                className="text-sm leading-relaxed mb-4 last:mb-0"
                style={{ color: '#94a3b8' }}
              >
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}