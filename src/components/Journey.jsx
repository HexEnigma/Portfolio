import { useEffect, useRef, useState } from 'react';

const timelineItems = [
  {
    phase: 'Foundation',
    title: 'Computer Science & Engineering',
    description:
      'Enrolled in a CS&E program to build a rigorous foundation in computing, algorithms, and software systems.',
    current: false,
    done: true,
  },
  {
    phase: 'Building Blocks',
    title: 'Programming Fundamentals',
    description:
      'Worked through C, C++, and Python — data structures, algorithms, problem-solving, and how computers actually run code.',
    current: false,
    done: true,
  },
  {
    phase: 'First Projects',
    title: 'Web Development',
    description:
      'Started building real applications. HTML, CSS, JavaScript, PHP — understanding the browser, forms, sessions, and databases.',
    current: false,
    done: true,
  },
  {
    phase: 'Going Deeper',
    title: 'Full-Stack Development',
    description:
      'Django, Django REST Framework, React, Tailwind CSS. Built CoLab Studio — a collaborative workspace with real-time communication.',
    current: true,
    done: false,
  },
  {
    phase: 'Next Chapter',
    title: 'Backend & System Design',
    description:
      'Expanding into distributed systems thinking, API design patterns, Redis, WebSockets, and understanding how software scales.',
    current: false,
    done: false,
  },
  {
    phase: 'Broadening Perspective',
    title: 'Networking & Protocols',
    description:
      'Learning how networks actually work: TCP/IP, DNS, HTTP internals, OSI model — the infrastructure beneath the web.',
    current: false,
    done: false,
  },
  {
    phase: 'Long-Term Direction',
    title: 'Cybersecurity',
    description:
      'The long-term goal. Understanding systems well enough to analyze, protect, and test them. Building toward a career in security.',
    current: false,
    done: false,
    final: true,
  },
];

function TimelineItem({ item, index, total }) {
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

  const isLeft = index % 2 === 0;

  return (
    <div
      ref={ref}
      className={`flex gap-0 items-start ${isLeft ? 'flex-row' : 'flex-row-reverse'} relative`}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translateX(0)'
          : `translateX(${isLeft ? '-20px' : '20px'})`,
        transition: `opacity 0.5s ${index * 80}ms ease, transform 0.5s ${index * 80}ms ease`,
      }}
    >
      {/* Text side */}
      <div className={`flex-1 pb-10 ${isLeft ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
        <p
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.6rem',
            color: item.current ? '#2dd4bf' : item.final ? '#6366f1' : '#475569',
            letterSpacing: '0.15em',
            marginBottom: '0.25rem',
          }}
        >
          {item.phase.toUpperCase()}
        </p>
        <h3
          style={{
            fontSize: '0.95rem',
            fontWeight: 600,
            color: item.current ? '#fff' : item.done ? '#94a3b8' : '#e2e8f0',
            marginBottom: '0.4rem',
          }}
        >
          {item.title}
        </h3>
        <p style={{ fontSize: '0.78rem', color: '#475569', lineHeight: 1.6 }}>
          {item.description}
        </p>
        {item.current && (
          <span
            className="inline-flex items-center gap-1.5 mt-2"
            style={{
              fontFamily: 'JetBrains Mono, monospace',
              fontSize: '0.6rem',
              color: '#2dd4bf',
            }}
          >
            <span
              style={{
                width: 5,
                height: 5,
                borderRadius: '50%',
                background: '#2dd4bf',
                boxShadow: '0 0 6px rgba(45,212,191,0.8)',
                display: 'inline-block',
              }}
              className="animate-pulse-dot"
            />
            CURRENTLY HERE
          </span>
        )}
      </div>

      {/* Center spine + node */}
      <div className="flex flex-col items-center" style={{ width: 40, flexShrink: 0 }}>
        {/* Node */}
        <div
          style={{
            width: item.current ? 16 : 11,
            height: item.current ? 16 : 11,
            borderRadius: '50%',
            background: item.current
              ? '#2dd4bf'
              : item.done
              ? 'rgba(45,212,191,0.4)'
              : item.final
              ? 'rgba(99,102,241,0.4)'
              : 'rgba(45,212,191,0.15)',
            border: `2px solid ${
              item.current
                ? '#2dd4bf'
                : item.done
                ? 'rgba(45,212,191,0.6)'
                : item.final
                ? 'rgba(99,102,241,0.5)'
                : 'rgba(45,212,191,0.2)'
            }`,
            boxShadow: item.current
              ? '0 0 16px rgba(45,212,191,0.6)'
              : 'none',
            transition: 'all 0.3s ease',
            marginTop: 6,
            flexShrink: 0,
            zIndex: 2,
          }}
        />
        {/* Connector line */}
        {index < total - 1 && (
          <div
            style={{
              width: 1,
              flex: 1,
              minHeight: 32,
              background: item.done
                ? 'linear-gradient(to bottom, rgba(45,212,191,0.5), rgba(45,212,191,0.15))'
                : 'rgba(255,255,255,0.07)',
              marginTop: 4,
            }}
          />
        )}
      </div>

      {/* Empty side for alignment */}
      <div className="flex-1" />
    </div>
  );
}

export default function Journey() {
  return (
    <section id="journey" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="section-label mb-4">Learning Journey</div>
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 tracking-tight">
          How I got here.
        </h2>
        <p className="text-sm mb-14" style={{ color: '#64748b' }}>
          Not a career timeline — a learning progression.
        </p>

        {/* Timeline: hidden on mobile, shown on sm+ */}
        <div className="hidden sm:block">
          {timelineItems.map((item, i) => (
            <TimelineItem key={item.title} item={item} index={i} total={timelineItems.length} />
          ))}
        </div>

        {/* Mobile: simple vertical list */}
        <div className="sm:hidden flex flex-col gap-6">
          {timelineItems.map((item, i) => (
            <div
              key={item.title}
              className="glass-card rounded-xl p-4 flex gap-3"
              style={{
                borderColor: item.current
                  ? 'rgba(45,212,191,0.25)'
                  : item.final
                  ? 'rgba(99,102,241,0.2)'
                  : 'rgba(255,255,255,0.07)',
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: item.current
                    ? '#2dd4bf'
                    : item.done
                    ? 'rgba(45,212,191,0.4)'
                    : 'rgba(45,212,191,0.15)',
                  boxShadow: item.current ? '0 0 10px rgba(45,212,191,0.6)' : 'none',
                  marginTop: 4,
                  flexShrink: 0,
                }}
              />
              <div>
                <p
                  style={{
                    fontFamily: 'JetBrains Mono, monospace',
                    fontSize: '0.58rem',
                    color: item.current ? '#2dd4bf' : '#475569',
                    letterSpacing: '0.12em',
                    marginBottom: '0.2rem',
                  }}
                >
                  {item.phase.toUpperCase()}
                </p>
                <h3 style={{ fontSize: '0.9rem', fontWeight: 600, color: '#e2e8f0', marginBottom: '0.3rem' }}>
                  {item.title}
                </h3>
                <p style={{ fontSize: '0.75rem', color: '#64748b', lineHeight: 1.5 }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
