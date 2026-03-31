import Image from 'next/image';
import { ProductCard } from './ProductCard';

const complementaryProducts = [
  {
    title: 'Cacao Ceremonial',
    description:
      'Preparaciones y elementos pensados para acompañar rituales de conexión y presencia.',
    image:
      'https://i0.wp.com/foodandpleasure.com/wp-content/uploads/2024/05/ceremonia-cacao-ceremonias-de-cacao-en-la-cdmx-foto-shutterstock.jpg?fit=1500%2C1001&ssl=1',
    cta: 'Ver productos'
  },
  {
    title: 'Esencias Naturales',
    description: 'Aromas, aceites y mezclas botánicas inspiradas en la energía del bosque.',
    image:
      'https://static.wixstatic.com/media/74567b_6a3a5152852749c1a43dbaf8ff1bb9a1~mv2.jpg/v1/fill/w_640,h_480,fp_0.50_0.50,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/74567b_6a3a5152852749c1a43dbaf8ff1bb9a1~mv2.jpg',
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
                src="https://instagram.fsjo8-1.fna.fbcdn.net/v/t51.82787-19/649711373_18090671792151647_3180661165325909143_n.jpg?efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLmRqYW5nby4xMDgwLmMyIn0&_nc_ht=instagram.fsjo8-1.fna.fbcdn.net&_nc_cat=111&_nc_oc=Q6cZ2gGjAf1Wy5TqpqvWUsmuYH6KXsz6GN65KO37Jw7MrIZ9RVty97MByTprcHi1ncN2tY-j0vpOBIzq6He9PWHUOxYA&_nc_ohc=3lxIZY9JlnEQ7kNvwFozR6D&_nc_gid=aK9n7GjqpDrI93uVdrwQwg&edm=APoiHPcBAAAA&ccb=7-5&oh=00_AfzZikwGHvFtqcT9NZIc_vyk-qwn12mNvGy5TlFhguv-WA&oe=69D2024F&_nc_sid=22de04"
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
