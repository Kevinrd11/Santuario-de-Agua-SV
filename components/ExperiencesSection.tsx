import { ExperienceCard } from './ExperienceCard';

const experiences = [
  {
    title: 'Aventuras y Tours',
    description:
      'Recorre senderos, montañas y rincones naturales en experiencias guiadas memorables.',
    image:
      'https://lh3.googleusercontent.com/gps-cs-s/AHVAwervHsHXv1Ai2RiPwnEZ2QnskH78o6fHZ32vhiTSXlv9x7Nyi0eYm4rhr4-NWKy0SLxvZz1tD_Cm3TIcs6mq-7RFAr7UFPKEpoJqjWpazkgS0RqnyXO50R3gP34nITv40yD2eocFAQ=s1360-w1360-h1020-rw'
  },
  {
    title: 'Fogatas Nocturnas',
    description:
      'Conecta con la noche, la calidez del fuego y momentos compartidos bajo las estrellas.',
    image:
      'https://campingdonquijote.com/wp-content/uploads/2024/03/b092d265faea2f4003bfe282a98b73b8.gif'
  },
  {
    title: 'Ceremonias & Cacao',
    description:
      'Experiencias íntimas de conexión, introspección y presencia en un entorno sagrado.',
    image:
      'https://img.chilango.com/cdn-cgi/image/quality=75,format=auto,onerror=redirect/cdn-cgi/image/width=1200,height=675,quality=75,format=auto,onerror=redirect/2023/03/ceremonia-de-cacao.jpg'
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
