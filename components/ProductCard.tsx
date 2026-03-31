import Image from 'next/image';

type ProductCardProps = {
  title: string;
  description: string;
  image: string;
  cta: string;
};

export function ProductCard({ title, description, image, cta }: ProductCardProps) {
  return (
    <article className="overflow-hidden rounded-3xl border border-earth/10 bg-[#fffaf0] shadow-premium transition hover:-translate-y-1">
      <div className="relative h-48">
        <Image src={image} alt={title} fill className="object-cover" />
      </div>
      <div className="p-6">
        <h3 className="title-serif mb-2 text-3xl text-forest">{title}</h3>
        <p className="mb-4 text-sm leading-relaxed text-earth/80">{description}</p>
        <p className="mb-4 text-gold" aria-label="Calificación de cinco estrellas">
          ★★★★★
        </p>
        <button
          type="button"
          className="rounded-full border border-forest/30 px-5 py-2 text-xs font-semibold uppercase tracking-wide text-forest transition hover:bg-forest hover:text-cream"
        >
          {cta}
        </button>
      </div>
    </article>
  );
}
