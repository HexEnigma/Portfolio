import { useEffect, useRef, useState } from 'react';
import { Shield, ArrowRight } from 'lucide-react';

const path = [
  { label: 'Software Engineering', desc: 'Build real systems. Understand the stack.', done: true },
  { label: 'Networking & Protocols', desc: 'TCP/IP, DNS, HTTP internals, packet analysis.', done: false },
  { label: 'Operating Systems', desc: 'How processes, memory, and permissions work.', done: false },
  { label: 'Security Fundamentals', desc: 'Cryptography, threat models, attack surfaces.', done: false },
  { label: 'Cybersecurity', desc: 'The long-term destination.', done: false, final: true },
];

export default function Cybersecurity() {
  const [visible, setVisible] = useState(false);
  const [animatedIndex, setAnimatedIndex] = useState(-1);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          // Animate path nodes in sequence
          path.forEach((_, i) => {
            setTimeout(() => setAnimatedIndex(i), i * 300 + 400);
          });
        }
      },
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
        <p className="text-sm mb-14 max-w-xl" style={{ color: '#64748b', lineHeight: 1.7 }}>
          Software engineering is where I'm building competency now. Cybersecurity is
          where I want to apply it — understanding systems well enough to think like
          someone trying to break them.
        </p>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: path diagram */}
          <div>
            {path.map((step, i) => (
              <div key={step.label} className="flex items-start gap-4">
                {/* Node + line */}
                <div className="flex flex-col items-center" style={{ width: 24, flexShrink: 0 }}>
                  <div
                    style={{
                      width: step.final ? 16 : 10,
                      height: step.final ? 16 : 10,
                      borderRadius: '50%',
                      background: step.final
                        ? animatedIndex >= i
                          ? '#6366f1'
                          : 'rgba(99,102,241,0.15)'
                        : step.done
                        ? animatedIndex >= i
                          ? '#2dd4bf'
                          : 'rgba(45,212,191,0.15)'
                        : animatedIndex >= i
                        ? 'rgba(45,212,191,0.3)'
                        : 'rgba(45,212,191,0.08)',
                      border: `2px solid ${
                        step.final
                          ? animatedIndex >= i
                            ? '#6366f1'
                            : 'rgba(99,102,241,0.2)'
                          : animatedIndex >= i
                          ? 'rgba(45,212,191,0.5)'
                          : 'rgba(45,212,191,0.1)'
                      }`,
                      boxShadow: step.final && animatedIndex >= i
                        ? '0 0 20px rgba(99,102,241,0.4)'
                        : step.done && animatedIndex >= i
                        ? '0 0 10px rgba(45,212,191,0.3)'
                        : 'none',
                      transition: 'all 0.4s ease',
                      marginTop: 2,
                    }}
                  />
                  {i < path.length - 1 && (
                    <div
                      style={{
                        width: 1,
                        height: 48,
                        background: animatedIndex > i
                          ? 'rgba(45,212,191,0.3)'
                          : 'rgba(255,255,255,0.06)',
                        transition: 'background 0.4s ease',
                      }}
                    />
                  )}
                </div>

                {/* Text */}
                <div style={{ paddingBottom: i < path.length - 1 ? '1.5rem' : 0 }}>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      fontWeight: 600,
                      color: step.final
                        ? animatedIndex >= i
                          ? '#a5b4fc'
                          : '#64748b'
                        : step.done
                        ? '#e2e8f0'
                        : animatedIndex >= i
                        ? '#94a3b8'
                        : '#475569',
                      transition: 'color 0.4s ease',
                      marginBottom: '0.2rem',
                    }}
                  >
                    {step.label}
                  </p>
                  <p style={{ fontSize: '0.75rem', color: '#475569', lineHeight: 1.5 }}>
                    {step.desc}
                  </p>
                  {step.done && (
                    <span
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.58rem',
                        color: '#2dd4bf',
                        letterSpacing: '0.1em',
                      }}
                    >
                      IN PROGRESS
                    </span>
                  )}
                  {step.final && animatedIndex >= i && (
                    <span
                      style={{
                        fontFamily: 'JetBrains Mono, monospace',
                        fontSize: '0.58rem',
                        color: '#6366f1',
                        letterSpacing: '0.1em',
                      }}
                    >
                      LONG-TERM GOAL
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Right: card */}
          <div
            className="glass-card rounded-2xl p-7"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(20px)',
              transition: 'opacity 0.6s 0.3s ease, transform 0.6s 0.3s ease',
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
              <Shield size={20} />
            </div>

            <h3 className="text-lg font-bold text-white mb-3 tracking-tight">
              The long game
            </h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: '#94a3b8' }}>
              My interest in cybersecurity isn't separate from software engineering —
              it grows from it. Understanding how web applications are built is how
              you understand how they can be attacked.
            </p>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#94a3b8' }}>
              I'm working toward that through real projects, networking fundamentals,
              and a structured plan to eventually specialize in security — not as a
              shortcut, but as a natural progression from what I'm building now.
            </p>

            <div className="flex flex-col gap-2">
              {[
                'Web application security fundamentals',
                'Network protocols and packet analysis',
                'Penetration testing concepts',
                'Cryptography basics',
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <ArrowRight size={12} color="#6366f1" style={{ flexShrink: 0 }} />
                  <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
