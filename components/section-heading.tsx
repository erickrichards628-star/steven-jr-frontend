'use client';

import { useRef, useEffect, useState } from 'react';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export function SectionHeading({ label, title, subtitle, center = true, light = false }: SectionHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`mb-12 ${center ? 'text-center' : ''} transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
    >
      {label && <p className={`section-label ${center ? 'justify-center' : ''} ${light ? 'text-[#E8C060]' : ''}`}>{label}</p>}
      <h2 className={`section-title text-3xl md:text-4xl lg:text-5xl font-bold ${light ? 'text-white' : ''}`}>{title}</h2>
      {center && <div className="gold-divider mx-auto mt-4" />}
      {subtitle && <p className={`mt-4 text-base ${light ? 'text-gray-300' : 'text-gray-500'} max-w-2xl ${center ? 'mx-auto' : ''}`}>{subtitle}</p>}
    </div>
  );
}
