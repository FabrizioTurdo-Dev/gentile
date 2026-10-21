import { Link } from "react-router-dom";
import { site } from "../data/site.js";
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
            <li>WhatsApp {site.whatsappLabel}</li>
            <li className="break-all">{site.email}</li>
            <li>{site.address}</li>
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
        <p className="container-page py-5 text-xs">
          {site.legalName} · CUIT {site.cuit} · Distribuidores oficiales FAM
        </p>
      </div>
    </footer>
  );
}
