import Image from 'next/image';

export function HeroSection() {
  return (
    <section id="inicio" className="relative min-h-screen overflow-hidden">
      <Image
        src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwepGfKTS6UNDnCtFIhJ2hiJLG9vAfbULhoVfqKDOSy82KK-c-rSUW8QEoFJ3BkNjEngt-pH4MBJ0wLpgk41ebjhND59xuVODuaQ50m97EzIoj0UMkuaJQLqzmu5g_DM8bABnfTEA=s1360-w1360-h1020-rw"
        alt="Persona meditando frente a montañas verdes"
        fill
        priority
        className="object-cover"
      />
      <div className="soft-overlay absolute inset-0" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 pb-20 pt-36 md:px-10">
        <div className="max-w-3xl text-cream">
          <p className="mb-5 inline-flex rounded-full border border-beige/45 bg-earth/30 px-4 py-1 text-xs uppercase tracking-[0.24em]">
            Eco-Luxury Wellness Retreat
          </p>
          <h1 className="title-serif mb-6 text-4xl leading-tight md:text-6xl">
            Un santuario entre montaña, bienestar y aventura
          </h1>
          <p className="mb-10 max-w-xl text-lg text-cream/90 md:text-xl">
            Vive experiencias transformadoras en medio de la naturaleza.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contacto"
              className="rounded-full bg-gold px-7 py-3 text-sm font-semibold uppercase tracking-wide text-earth transition hover:bg-beige"
            >
              Reservar experiencia
            </a>
            <a
              href="#experiencias"
              className="rounded-full border border-cream/75 bg-cream/10 px-7 py-3 text-sm font-semibold uppercase tracking-wide transition hover:bg-cream hover:text-forest"
            >
              Explorar el santuario
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
