export function Footer() {
  return (
    <footer id="contacto" className="bg-[#1f2d24] py-14 text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4 md:px-10">
        <div>
          <p className="title-serif mb-3 text-3xl">Santuario de Agua</p>
          <p className="text-sm text-cream/75">Retiro eco-luxury para reconectar con tu esencia.</p>
        </div>
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-beige/75">Links rápidos</p>
          <ul className="space-y-2 text-sm text-cream/85">
            <li><a href="#inicio">Inicio</a></li>
            <li><a href="#experiencias">Experiencias</a></li>
            <li><a href="#el-domo">El Domo</a></li>
            <li><a href="#sobre-nosotros">Sobre Nosotros</a></li>
          </ul>
        </div>
        <div id="tienda">
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-beige/75">Redes sociales</p>
          <ul className="space-y-2 text-sm text-cream/85">
            <li><a href="https://instagram.com" aria-label="Instagram">Instagram</a></li>
            <li><a href="https://facebook.com" aria-label="Facebook">Facebook</a></li>
            <li><a href="https://youtube.com" aria-label="YouTube">YouTube</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-sm uppercase tracking-[0.2em] text-beige/75">Contacto</p>
          <ul className="space-y-2 text-sm text-cream/85">
            <li>San Vicente, Ciudad Quesada</li>
            <li>+506 8888 8888</li>
            <li>hola@santuariodeagua.com</li>
          </ul>
        </div>
      </div>
      <p className="mt-10 text-center text-xs text-cream/60">
        © {new Date().getFullYear()} Santuario de Agua. Todos los derechos reservados.
      </p>
    </footer>
  );
}
