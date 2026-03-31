import { ExperienceCard } from './ExperienceCard';

const experiences = [
  {
    title: 'Aventuras y Tours',
    description:
      'Recorre senderos, montañas y rincones naturales en experiencias guiadas memorables.',
    image:
      'https://images.unsplash.com/photo-1464822759844-d150ad6d7f45?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Fogatas Nocturnas',
    description:
      'Conecta con la noche, la calidez del fuego y momentos compartidos bajo las estrellas.',
    image:
      'https://images.unsplash.com/photo-1505852679233-d9fd70aff56d?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Ceremonias & Cacao',
    description:
      'Experiencias íntimas de conexión, introspección y presencia en un entorno sagrado.',
    image:
      'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=900&q=80'
  },
  {
    title: 'Espiritualidad & Bienestar',
    description: 'Espacios creados para respirar, pausar, reconectar y volver a ti.',
    image:
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80'
  }
];

export function ExperiencesSection() {
  return (
    <section id="experiencias" className="section-texture bg-cream py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 text-center">
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-earth/70">Vive el santuario</p>
          <h2 className="title-serif text-4xl text-forest md:text-5xl">Experiencias Principales</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {experiences.map((experience) => (
            <ExperienceCard key={experience.title} {...experience} />
          ))}
        </div>
      </div>
    </section>
  );
}
