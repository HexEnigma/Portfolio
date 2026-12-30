import { useState, useEffect } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import profilePic from '../assets/profile.png'; // your image – adjust path if needed

// --- The original SystemViz is removed because we no longer need it.
// If you want to keep it for later, you can add it back below.

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-20 pb-16 px-6"
      aria-label="Introduction"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-12 lg:gap-10 items-center">
          {/* Left: Text – unchanged */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.7s ease, transform 0.7s ease',
            }}
          >
            <div className="section-label mb-6">
              Computer Science Student · Full-Stack Developer
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[2.5rem] font-bold leading-[1.4] tracking-tight mb-5" style={{ lineHeight: 1.4 }}>
              <span className="text-white sm:whitespace-nowrap">Building systems.</span>
              <br />
              <span className="gradient-text sm:whitespace-nowrap">Engineering solutions.</span>
              <br />
              <span className="sm:whitespace-nowrap" style={{ color: '#475569' }}>Fail. Learn. Build better.</span>
            </h1>

            <p
              className="text-base sm:text-lg leading-[1.4] mb-8 max-w-xl"
              style={{ color: '#94a3b8' }}
            >
              This is <span className="text-slate-200 font-medium">Hamim Shahriar</span>, a Computer Science student focused on Python, Django, Django REST Framework, React, and backend development. I enjoy building web applications, designing APIs, automating repetitive tasks, and solving real-world problems through code.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <button
                onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-primary"
              >
                View Projects
                <ArrowRight size={15} />
              </button>
              <a
                href="https://github.com/HexEnigma"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <FaGithub size={15} />
                GitHub
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="relative flex items-center justify-center" style={{ width: 12, height: 12 }}>
                <div
                  style={{
                    position: 'absolute',
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    background: 'rgba(45,212,191,0.2)',
                    animation: 'pulse-ring 2s ease-out infinite',
                  }}
                />
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    background: '#2dd4bf',
                    boxShadow: '0 0 6px rgba(45,212,191,0.8)',
                  }}
                />
              </div>
              <span style={{ fontSize: '0.8rem', color: '#64748b', fontFamily: 'JetBrains Mono, monospace' }}>
                Currently building &amp; learning
              </span>
            </div>
          </div>

          {/* Right: Photo card with floating and grayscale hover effect */}
          <div
            className="flex justify-center lg:justify-end"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(24px)',
              transition: 'opacity 0.7s 0.2s ease, transform 0.7s 0.2s ease',
            }}
          >
            <div
              className="group animate-float"
              style={{
                background: 'rgba(2,14,17,0.7)',
                border: '1px solid rgba(45,212,191,0.2)',
                borderRadius: '16px',
                padding: '0.5rem',
                backdropFilter: 'blur(20px)',
                boxShadow: '0 0 60px rgba(45,212,191,0.08), inset 0 1px 0 rgba(255,255,255,0.05)',
                width: '100%',
                maxWidth: 320,
                overflow: 'hidden',
              }}
            >
              <img
                src={profilePic}
                alt="Hamim Shahriar"
                className="w-full h-auto aspect-square object-cover rounded-xl grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-105"
              />
            </div>
          </div>
        </div>

        {/* Scroll cue – unchanged */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          style={{ opacity: 0.4 }}
          aria-hidden="true"
        >
          <ChevronDown size={18} color="#2dd4bf" className="animate-bounce" />
        </div>
      </div>
    </section>
  );
}