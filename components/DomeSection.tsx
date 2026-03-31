import Image from 'next/image';

export function DomeSection() {
  return (
    <section id="el-domo" className="bg-[#1a2b22] py-24 text-cream md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:items-center md:px-10">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.24em] text-beige/70">Hospedaje premium</p>
          <h2 className="title-serif mb-6 text-5xl leading-tight">El Domo</h2>
          <p className="mb-8 max-w-xl text-lg leading-relaxed text-cream/85">
            Conéctate con la naturaleza y despierta junto al majestuoso volcán Platanar en nuestro
            domo geodésico de lujo.
          </p>
          <a
            href="#contacto"
            className="inline-flex rounded-full bg-gold px-8 py-3 text-sm font-semibold uppercase tracking-wide text-earth transition hover:bg-beige"
          >
            Reservar
          </a>
        </div>
        <div className="relative h-[460px] overflow-hidden rounded-[2rem] shadow-premium">
          <Image
            src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1400&q=80"
            alt="Domo geodésico de lujo en medio del bosque"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-forest/60 via-transparent to-gold/15" />
        </div>
      </div>
    </section>
  );
}
