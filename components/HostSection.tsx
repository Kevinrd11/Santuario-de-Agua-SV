import Image from 'next/image';
import { ProductCard } from './ProductCard';

const complementaryProducts = [
  {
    title: 'Cacao Ceremonial',
    description:
      'Preparaciones y elementos pensados para acompañar rituales de conexión y presencia.',
    image:
      'https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80',
    cta: 'Ver productos'
  },
  {
    title: 'Esencias Naturales',
    description: 'Aromas, aceites y mezclas botánicas inspiradas en la energía del bosque.',
    image:
      'https://images.unsplash.com/photo-1608571423539-e951a3f2eab6?auto=format&fit=crop&w=900&q=80',
    cta: 'Ver más'
  },
  {
    title: 'Bienestar y Terapias',
    description: 'Experiencias enfocadas en descanso, balance emocional y reconexión interior.',
    image:
      'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=900&q=80',
    cta: 'Ver más'
  }
];

export function HostSection() {
  return (
    <section id="sobre-nosotros" className="section-texture bg-cream py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-8 xl:grid-cols-4">
          <article className="overflow-hidden rounded-3xl border border-earth/10 bg-[#fffaf0] shadow-premium xl:col-span-1">
            <div className="relative h-72">
              <Image
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
                alt="Oliver Noyola, guía y fundador"
                fill
                className="object-cover"
              />
            </div>
            <div className="p-6">
              <h2 className="title-serif text-4xl text-forest">Oliver Noyola</h2>
              <p className="mb-4 text-sm uppercase tracking-[0.22em] text-earth/65">Guía y fundador</p>
              <p className="text-sm leading-relaxed text-earth/80">
                Un oasis de espiritualidad en San Vicente, Ciudad Quesada, donde la naturaleza y la
                experiencia se encuentran para sanar, respirar y conectar.
              </p>
            </div>
          </article>

          <div className="grid gap-6 md:grid-cols-2 xl:col-span-3 xl:grid-cols-3">
            {complementaryProducts.map((product) => (
              <ProductCard key={product.title} {...product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
