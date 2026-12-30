import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="py-8 px-6">
      {/* Teal accent line */}
      <div
        style={{
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(45,212,191,0.3), transparent)',
          marginBottom: '2rem',
        }}
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p style={{ fontSize: '0.78rem', color: '#334155' }}>
          © 2026 Hamim Shahriar
        </p>

        <p
          style={{
            fontSize: '0.72rem',
            color: '#334155',
            fontFamily: 'JetBrains Mono, monospace',
          }}
        >
          Built with React · Deployed on Vercel
        </p>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/HexEnigma"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors"
            style={{ color: '#475569' }}
            aria-label="GitHub"
            onMouseEnter={(e) => (e.currentTarget.style.color = '#2dd4bf')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
          >
            <FaGithub size={15} />
          </a>
          <a
            href="https://www.linkedin.com/in/hamim-shahriar"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors"
            style={{ color: '#475569' }}
            aria-label="LinkedIn"
            onMouseEnter={(e) => (e.currentTarget.style.color = '#60a5fa')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
          >
            <FaLinkedinIn size={15} />
          </a>
          <a
            href="https://mail.google.com/mail/u/0/?fs=1&to=hamimshahriar17@gmail.com&tf=cm" target="_blank" rel="noopener noreferrer"
            className="transition-colors"
            style={{ color: '#475569' }}
            aria-label="Email"
            onMouseEnter={(e) => (e.currentTarget.style.color = '#2dd4bf')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#475569')}
          >
            <Mail size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
