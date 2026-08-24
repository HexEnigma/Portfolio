import { useState, useEffect } from 'react';

export default function MouseSpotlight() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[1]"
      aria-hidden="true"
      style={{
        background: `radial-gradient(
          700px circle at ${mousePos.x}px ${mousePos.y}px,
          rgba(45,212,191,0.07),
          transparent 40%
        )`,
      }}
    />
  );
}
