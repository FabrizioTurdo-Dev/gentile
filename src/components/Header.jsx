import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton.jsx";
import logo from "../assets/logo-gentile.png";

const links = [
  { to: "/productos", label: "Productos" },
  { to: "/#glicol", label: "Por qué glicol" },
  { to: "/#proyectos", label: "Proyectos" },
  { to: "/#empresa", label: "Empresa" },
  { to: "/#contacto", label: "Contacto" },
];

// Logo en PNG hasta recibir el vector. Sobre fondo oscuro va en blanco.
export function Wordmark({ light = false }) {
  return (
    <img
      src={logo}
      alt="Gentile"
      width="720"
      height="240"
      className={`h-12 w-auto ${light ? "brightness-0 invert" : ""}`}
    />
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link to="/" aria-label="Gentile, inicio" onClick={() => setOpen(false)}><Wordmark /></Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Principal">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className="text-[0.95rem] font-semibold text-ink/80 hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <WhatsAppButton className="!py-2.5">WhatsApp</WhatsAppButton>
        </div>
        <button className="-mr-2 p-2 lg:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-line bg-paper lg:hidden" aria-label="Principal">
          <div className="container-page flex flex-col py-3">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="border-b border-line py-3 text-lg font-semibold last:border-0">
                {l.label}
              </Link>
            ))}
            <WhatsAppButton className="mt-3">Consultar por WhatsApp</WhatsAppButton>
          </div>
        </nav>
      )}
    </header>
  );
}
