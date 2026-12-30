import { useEffect, useRef, useState } from 'react';

const timelineItems = [
  {
    phase: 'Foundation',
    title: 'Computer Science & Engineering',
    description:
      'Started my BSc in Computer Science & Engineering to develop a strong foundation in computing, programming, algorithms, and software systems.',
    current: false,
    done: true,
  },
  {
    phase: 'Building Blocks',
    title: 'Programming Fundamentals',
    description:
      'Worked with C, C++, and Python, developing problem-solving skills and understanding programming concepts, data structures, and algorithms.',
    current: false,
    done: true,
  },
  {
    phase: 'First Projects',
    title: 'Web Development',
    description:
      'Started building web applications using HTML, CSS, JavaScript, and PHP. Learned how frontend interfaces interact with backend logic, forms, sessions, and databases.',
    current: false,
    done: true,
  },
  {
    phase: 'Going Deeper',
    title: 'Full-Stack Development',
    description:
      'Moved into Python, Django, Django REST Framework, React, and Tailwind CSS. Started building more complex applications involving authentication, APIs, database management, and real-time communication.',
    current: false,
    done: true,
  },
  {
    phase: 'Currently Here',
    title: 'Backend Engineering & System Design',
    description:
      'Exploring backend architecture, REST API design, asynchronous processing, database optimization, Redis, WebSockets, and the engineering principles behind reliable and scalable applications.',
    current: true,
    done: false,
  },
  {
    phase: 'Next Chapter',
    title: 'Advanced Backend & Distributed Systems',
    description:
      'Deepening my understanding of system architecture, event-driven systems, background task processing, deployment, performance, and distributed application design.',
    current: false,
    done: false,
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
        transform: visible ? 'translateX(0)' : `translateX(${isLeft ? '-20px' : '20px'})`,
        transition: `opacity 0.5s ${index * 80}ms ease, transform 0.5s ${index * 80}ms ease`,
      }}
    >
      {/* Text side */}
      <div className={`flex-1 pb-10 ${isLeft ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
        <p
          style={{
            fontFamily: 'JetBrains Mono, monospace',
            fontSize: '0.6rem',
            color: item.current ? '#2dd4bf' : '#475569',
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
      </div>

      {/* Center spine + node */}
      <div className="flex flex-col items-center" style={{ width: 40, flexShrink: 0 }}>
        <div
          style={{
            width: item.current ? 16 : 11,
            height: item.current ? 16 : 11,
            borderRadius: '50%',
            background: item.current
              ? '#2dd4bf'
              : item.done
              ? 'rgba(45,212,191,0.4)'
              : 'rgba(45,212,191,0.15)',
            border: `2px solid ${
              item.current
                ? '#2dd4bf'
                : item.done
                ? 'rgba(45,212,191,0.6)'
                : 'rgba(45,212,191,0.2)'
            }`,
            boxShadow: item.current ? '0 0 16px rgba(45,212,191,0.6)' : 'none',
            transition: 'all 0.3s ease',
            marginTop: 6,
            flexShrink: 0,
            zIndex: 2,
          }}
        />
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
          Not a career timeline, but a progression of learning, building, and exploring.
        </p>

        {/* Timeline: hidden on mobile, shown on sm+ */}
        <div className="hidden sm:block">
          {timelineItems.map((item, i) => (
            <TimelineItem key={item.title} item={item} index={i} total={timelineItems.length} />
          ))}
        </div>

        {/* Mobile: simple vertical list */}
        <div className="sm:hidden flex flex-col gap-6">
          {timelineItems.map((item) => (
            <div
              key={item.title}
              className="glass-card rounded-xl p-4 flex gap-3"
              style={{
                borderColor: item.current
                  ? 'rgba(45,212,191,0.25)'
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