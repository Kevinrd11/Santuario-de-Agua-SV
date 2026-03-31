'use client';

import { useEffect, useState } from 'react';

const links = ['Inicio', 'Experiencias', 'El Domo', 'Tienda', 'Sobre Nosotros', 'Contacto'];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-forest/90 shadow-premium backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 text-cream md:px-10">
        <a href="#inicio" className="title-serif text-2xl font-semibold">
          Santuario de Agua
        </a>
        <ul className="hidden gap-7 text-sm font-medium tracking-wide lg:flex">
          {links.map((item) => (
            <li key={item}>
              <a
                href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
                className="border-b border-transparent pb-1 transition hover:border-beige/80 hover:text-beige"
              >
                {item}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
