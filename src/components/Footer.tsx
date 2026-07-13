import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-auto bg-pine-950 text-sand-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl font-semibold text-sand-50">
            La Hoya
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-pine-200">
            Un nuevo modelo de espacio público construido entre todos.
            Ecoparque de Yerba Buena, Tucumán.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-pine-300">
            Navegación
          </p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <li><Link href="/proyecto" className="hover:text-white">El Proyecto</Link></li>
            <li><Link href="/participa" className="hover:text-white">Participá</Link></li>
            <li><Link href="/avances" className="hover:text-white">Avances</Link></li>
            <li><Link href="/aliados" className="hover:text-white">Aliados</Link></li>
            <li><Link href="/contacto" className="hover:text-white">Contacto</Link></li>
            <li><Link href="/donar" className="font-semibold text-clay-300 hover:text-clay-200">Donar</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-pine-300">
            Impulsan
          </p>
          <ul className="mt-4 space-y-2 text-sm text-pine-100">
            <li>Municipalidad de Yerba Buena</li>
            <li>Meta Tucumán</li>
            <li>CB · Atrio</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-pine-800">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-pine-300 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© 2026 Ecoparque La Hoya · Fondo único con cuenta dedicada y rendición pública.</p>
          <p>Yerba Buena, Tucumán, Argentina</p>
        </div>
      </div>
    </footer>
  );
}
