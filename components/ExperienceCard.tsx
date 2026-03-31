import Image from 'next/image';

type ExperienceCardProps = {
  title: string;
  description: string;
  image: string;
};

export function ExperienceCard({ title, description, image }: ExperienceCardProps) {
  return (
    <article className="group relative h-[440px] overflow-hidden rounded-3xl shadow-premium">
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/35 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-7 text-cream">
        <h3 className="title-serif mb-3 text-3xl">{title}</h3>
        <p className="mb-5 text-sm leading-relaxed text-cream/85">{description}</p>
        <button
          type="button"
          className="rounded-full border border-beige/80 px-5 py-2 text-xs font-semibold uppercase tracking-wide transition hover:bg-beige hover:text-forest"
        >
          Más info
        </button>
      </div>
    </article>
  );
}
