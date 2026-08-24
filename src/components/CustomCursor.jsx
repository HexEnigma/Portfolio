import { useState, useEffect, useRef } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [ringPos, setRingPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isPointer, setIsPointer] = useState(false);
  const ringRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);

  useEffect(() => {
    // Only on desktop (non-touch)
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      ringRef.current = { x: e.clientX, y: e.clientY };

      const el = document.elementFromPoint(e.clientX, e.clientY);
      if (el) {
        const style = window.getComputedStyle(el).cursor;
        setIsPointer(style === 'pointer');
        setIsHovering(
          el.closest('a, button, [role="button"], .glass-card-hover, .skill-card, .project-card') !== null
        );
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });

    // Smooth ring lerp
    let prev = { x: -100, y: -100 };
    const lerp = (a, b, t) => a + (b - a) * t;
    const loop = () => {
      prev.x = lerp(prev.x, ringRef.current.x, 0.12);
      prev.y = lerp(prev.y, ringRef.current.y, 0.12);
      setRingPos({ x: prev.x, y: prev.y });
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Dot */}
      <div
        className="pointer-events-none fixed z-[9999]"
        style={{
          left: pos.x,
          top: pos.y,
          transform: 'translate(-50%, -50%)',
          width: isHovering ? 6 : 5,
          height: isHovering ? 6 : 5,
          borderRadius: '50%',
          background: '#2dd4bf',
          transition: 'width 0.15s, height 0.15s',
          boxShadow: '0 0 8px rgba(45,212,191,0.8)',
        }}
        aria-hidden="true"
      />
      {/* Ring */}
      <div
        className="pointer-events-none fixed z-[9998]"
        style={{
          left: ringPos.x,
          top: ringPos.y,
          transform: 'translate(-50%, -50%)',
          width: isHovering ? 40 : 28,
          height: isHovering ? 40 : 28,
          borderRadius: '50%',
          border: `1px solid ${isHovering ? 'rgba(45,212,191,0.6)' : 'rgba(45,212,191,0.3)'}`,
          transition: 'width 0.2s, height 0.2s, border-color 0.2s',
          mixBlendMode: 'normal',
        }}
        aria-hidden="true"
      />
    </>
  );
}
