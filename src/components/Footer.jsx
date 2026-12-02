import { Link } from "react-router-dom";
import { site, devCredit, whatsappUrl, mapDirectionsUrl } from "../data/site.js";
import { categories } from "../data/catalog.js";
import { Wordmark } from "./Header.jsx";

export default function Footer() {
  return (
    <footer className="bg-ink text-frost/80">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Wordmark light />
          <p className="text-sm">Fabricamos equipos de frío para heladerías hace {site.years} años.</p>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-paper">Productos</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}><Link className="hover:text-paper" to={`/productos/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-paper">Contacto</h3>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-paper" href={whatsappUrl("Hola, quiero hacer una consulta.")} target="_blank" rel="noreferrer">WhatsApp {site.whatsappLabel}</a></li>
            <li><a className="break-all hover:text-paper" href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a className="hover:text-paper" href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer">{site.address}</a></li>
            <li>{site.hours}</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-widest text-paper">Empresa</h3>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-paper" to="/#empresa">Nuestra historia</Link></li>
            <li><Link className="hover:text-paper" to="/#proyectos">Proyectos</Link></li>
            <li><Link className="hover:text-paper" to="/#preguntas">Preguntas frecuentes</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>{site.legalName} · CUIT {site.cuit} · Distribuidores oficiales FAM</p>
          <a
            href={devCredit.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Desarrollado por ${devCredit.name}, escribile por WhatsApp`}
            className="group inline-flex min-h-11 items-center gap-1.5 self-start sm:self-auto"
          >
            Desarrollado por
            <span className="font-semibold text-gold underline decoration-gold/0 underline-offset-4 transition group-hover:decoration-gold">
              {devCredit.name}
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
