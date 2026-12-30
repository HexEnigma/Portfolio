import { useEffect, useRef, useState } from 'react';
import { Shield } from 'lucide-react';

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
    'Full-Stack Development',
    'Database Design',
    'Real-Time Systems',
    'Software Architecture',
    'Automation',
  ];

  return (
    <section id="about" className="py-24 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <div className="section-label mb-4">About</div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-14 tracking-tight">
          A developer in progress.
        </h2>

        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <p className="text-base leading-relaxed mb-5" style={{ color: '#94a3b8' }}>
            I'm a Computer Science &amp; Engineering student based in{' '}
            <span className="text-slate-300">Dhaka, Bangladesh</span>, focused on building
            practical software and understanding how systems work, from frontend interfaces
            to backend architecture, databases, and infrastructure.
          </p>
          <p className="text-base leading-relaxed mb-5" style={{ color: '#94a3b8' }}>
            I primarily work with{' '}
            <span className="text-slate-300">Python, Django, and Django REST Framework</span>{' '}
            on the backend, and <span className="text-slate-300">React with Tailwind CSS</span>{' '}
            on the frontend. I've built applications involving REST APIs, real-time
            communication using Redis and WebSockets, relational databases such as
            PostgreSQL and MySQL, and automation using Python.
          </p>
          <p className="text-base leading-relaxed mb-8" style={{ color: '#94a3b8' }}>
            I enjoy turning ideas into functional applications, solving engineering
            problems, and continuously improving the way software is designed and built.
            My goal is to grow as a well-rounded software engineer, with a strong
            foundation in backend and full-stack development.
          </p>

          {/* Location card — clickable, opens Gmail compose */}
          <a
            href="https://mail.google.com/mail/u/0/?fs=1&to=hamimshahriar17@gmail.com&tf=cm"
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card glass-card-hover rounded-xl p-4 flex items-center gap-3 max-w-sm mb-10"
            style={{ textDecoration: 'none' }}
            aria-label="Email Hamim Shahriar — open Gmail compose"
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
          </a>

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
      </div>
    </section>
  );
}