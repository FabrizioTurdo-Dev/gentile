import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { pendingProducts, getCategory } from "../data/catalog.js";
import { devWhatsappUrl } from "../data/site.js";

// Solo en la vista previa: las fichas que tienen datos de ejemplo o incompletos,
// para que Lucas las revise y mande las correcciones.
export default function Revisar() {
  const n = pendingProducts.length;
  return (
    <>
      <section className="border-b border-line bg-frost">
        <div className="container-page space-y-3 py-8 sm:space-y-4 sm:py-12">
          <p className="eyebrow">Vista previa para Tecnotermica</p>
          <h1 className="text-4xl font-bold leading-none sm:text-6xl">Fichas para revisar</h1>
          <p className="max-w-2xl text-steel sm:text-lg">
            {n === 1 ? "Esta ficha tiene" : `Estas ${n} fichas tienen`} datos de ejemplo o incompletos. Abrí cada una,
            fijate qué falta y mandá la corrección por WhatsApp. Cuando estén completas, esta página y el aviso de arriba
            se sacan.
          </p>
        </div>
      </section>

      <section className="container-page py-10 sm:py-12">
        <ol className="grid gap-4">
          {pendingProducts.map((p) => {
            const cover = p.imageFit === "cover";
            const href = `/productos/${p.category}/${p.slug}`;
            return (
              // Celular: miniatura al lado del título y, abajo, qué falta y los botones.
              // Escritorio: foto a la izquierda, texto al centro y botones a la derecha.
              <li key={p.slug} className="grid grid-cols-[88px_1fr] gap-x-4 gap-y-3 rounded-card border border-line p-4 sm:grid-cols-[176px_1fr] sm:gap-x-6 sm:p-5 lg:grid-cols-[176px_1fr_auto]">
                <Link to={href} tabIndex={-1} aria-hidden="true" className={`block aspect-[4/3] self-start overflow-hidden rounded-card bg-frost sm:row-span-2 ${cover ? "" : "p-1.5 sm:p-3"}`}>
                  <img src={p.image} alt="" loading="lazy" className={`h-full w-full ${cover ? "object-cover" : "object-contain mix-blend-multiply"}`} />
                </Link>
                <div className="space-y-1 self-center sm:self-end">
                  <p className="text-xs font-semibold uppercase tracking-wider text-steel">{getCategory(p.category)?.name}</p>
                  <h2 className="text-xl font-bold leading-tight sm:text-2xl">{p.name}</h2>
                </div>
                <p className="col-span-2 max-w-prose text-steel sm:col-span-1 sm:col-start-2">
                  <strong className="font-semibold text-ink">Qué falta:</strong> {p.revisar}
                </p>
                <div className="col-span-2 flex flex-wrap gap-2 sm:col-span-1 sm:col-start-2 lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:flex-col lg:self-center">
                  <Link to={href} className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-card bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition hover:bg-brand-dark active:translate-y-px sm:flex-none">
                    Abrir ficha <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <a
                    href={devWhatsappUrl(`Hola Fabrizio, sobre la ficha "${p.name}": `)}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Mandar corrección de ${p.name} a Fabrizio por WhatsApp`}
                    className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-card border border-line px-4 py-2.5 text-sm font-semibold transition hover:border-brand hover:text-brand active:translate-y-px sm:flex-none"
                  >
                    <MessageCircle size={16} className="text-whatsapp" aria-hidden="true" /> Mandar corrección
                  </a>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </>
  );
}
