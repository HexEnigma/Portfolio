import { useEffect, useRef, useState } from 'react';

import { ExternalLink, Mail, ArrowUpRight } from 'lucide-react';
import { FaFacebookF, FaGithub, FaLinkedinIn } from 'react-icons/fa';

const links = [
  {
    label: 'GitHub',
    sub: 'HexEnigma',
    href: 'https://github.com/HexEnigma',
    icon: FaGithub,
    color: '#e2e8f0',
  },
  {
    label: 'LinkedIn',
    sub: 'hamim-shahriar',
    href: 'https://www.linkedin.com/in/hamim-shahriar',
    icon: FaLinkedinIn,
    color: '#60a5fa',
  },
  {
    label: 'Email',
    sub: 'hamimshahriar17@gmail.com',
    href: 'https://mail.google.com/mail/u/0/?fs=1&to=hamimshahriar17@gmail.com&tf=cm',
    icon: Mail,
    color: '#2dd4bf',
  },
  {
    label: 'Facebook',
    sub: 'Hamim Shahriar',
    href: 'https://m.facebook.com/HamimShahriar4/',
    icon: FaFacebookF,
    color: '#818cf8',
  },
];

export default function Contact() {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" className="py-24 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <div
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(20px)',
            transition: 'opacity 0.6s ease, transform 0.6s ease',
          }}
        >
          <div className="section-label mb-6 justify-center">
            Contact
          </div>

          <h2
            className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-5"
            style={{ lineHeight: 1.1 }}
          >
            Let's build something.
          </h2>

          <p
            className="text-base max-w-xl mx-auto mb-12"
            style={{ color: '#94a3b8', lineHeight: 1.7 }}
          >
            I'm always interested in connecting with developers, collaborating on
            projects, and learning from the community. Feel free to reach out through
            any of these.
          </p>

          {/* Contact cards */}
          <div className="grid sm:grid-cols-2 gap-4 text-left max-w-xl mx-auto">
            {links.map((link, i) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('mailto') ? undefined : '_blank'}
                  rel={
                    link.href.startsWith('mailto')
                      ? undefined
                      : 'noopener noreferrer'
                  }
                  className="glass-card glass-card-hover rounded-xl p-4 flex items-center gap-3 group"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible
                      ? 'translateY(0)'
                      : 'translateY(16px)',
                    transition: `opacity 0.5s ${i * 80}ms ease, transform 0.5s ${i * 80}ms ease`,
                    textDecoration: 'none',
                  }}
                  aria-label={`${link.label}: ${link.sub}`}
                >
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '9px',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: link.color,
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={16} />
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {link.label}
                    </p>

                    <p
                      className="text-xs truncate"
                      style={{
                        color: '#64748b',
                        fontFamily: 'JetBrains Mono, monospace',
                      }}
                    >
                      {link.sub}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={14}
                    color="#475569"
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 flex-shrink-0"
                  />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}