import { useState, useEffect } from 'react';
import { GitFork, Mail, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Journey', href: '#journey' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });

    // Active section tracking
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );
    document.querySelectorAll('section[id]').forEach((s) => observer.observe(s));

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNav = (href) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled
          ? 'rgba(2,14,17,0.85)'
          : 'rgba(2,14,17,0.6)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: scrolled
          ? '1px solid rgba(45,212,191,0.12)'
          : '1px solid rgba(255,255,255,0.05)',
        boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.3)' : 'none',
        transition: 'all 0.3s ease',
      }}
    >
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between" aria-label="Main navigation">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex items-center gap-2 group"
          aria-label="Home"
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold transition-all duration-200 group-hover:shadow-[0_0_15px_rgba(45,212,191,0.4)]"
            style={{
              background: 'rgba(45,212,191,0.1)',
              border: '1px solid rgba(45,212,191,0.3)',
              color: '#2dd4bf',
              fontFamily: 'JetBrains Mono, monospace',
            }}
          >
            HS
          </div>
          <span className="text-sm font-semibold text-slate-300 hidden sm:block">
            Hamim<span className="text-teal-400"> Shahriar</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className={`nav-link bg-transparent border-0 ${active === link.href.slice(1) ? 'active' : ''}`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="https://github.com/HexEnigma"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline py-1.5 px-3 text-xs"
            aria-label="GitHub profile"
          >
            <GitFork size={14} />
            GitHub
          </a>
          <a
            href="mailto:hamimshahriar17@gmail.com"
            className="btn-primary py-1.5 px-3 text-xs"
            aria-label="Send email"
          >
            <Mail size={14} />
            Contact
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 text-slate-400 hover:text-teal-400 transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className="md:hidden overflow-hidden transition-all duration-300"
        style={{ maxHeight: menuOpen ? '320px' : '0' }}
      >
        <div
          className="px-6 py-4 flex flex-col gap-1"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              className="text-left px-3 py-2.5 text-slate-300 hover:text-teal-400 text-sm font-medium transition-colors rounded-lg hover:bg-white/5 border-0 bg-transparent w-full"
            >
              {link.label}
            </button>
          ))}
          <div className="flex gap-2 mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
            <a
              href="https://github.com/HexEnigma"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline py-2 px-4 text-xs flex-1 justify-center"
            >
              <GitFork size={14} />
              GitHub
            </a>
            <a
              href="mailto:hamimshahriar17@gmail.com"
              className="btn-primary py-2 px-4 text-xs flex-1 justify-center"
            >
              <Mail size={14} />
              Email
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
