import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PhotoSlot from "./PhotoSlot.jsx";
import { potesOf } from "../data/catalog.js";

export default function ProductCard({ product }) {
  const s = product.specs || {};
  const models = product.models?.rows.length;
  const potes = potesOf(product);
  const min = Math.min(...potes), max = Math.max(...potes);
  const facts = [
    potes.length > 0 && (min === max ? `${min} potes` : `De ${min} a ${max} potes`),
    s.frentes, s.ancho && `${s.ancho} cm de ancho`,
    models && `${models} ${models === 1 ? "modelo" : "modelos"}`,
  ].filter(Boolean);
  const cover = product.imageFit === "cover";
  return (
    <Link
      to={`/productos/${product.category}/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-paper transition hover:border-brand hover:shadow-[0_8px_24px_-12px_rgb(23_19_16/0.25)]"
    >
      {product.image ? (
        <div className={`flex aspect-[4/3] items-center justify-center overflow-hidden border-b border-line bg-frost ${cover ? "" : "p-6"}`}>
          <img
            src={product.image} alt={product.name} loading="lazy"
            className={`h-full w-full ${cover ? "object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100" : "object-contain mix-blend-multiply"}`}
          />
        </div>
      ) : (
        <PhotoSlot label="Foto del producto" className="aspect-[4/3] rounded-none border-0 border-b" />
      )}
      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-wider text-steel">
          <span>{product.line}</span>
          {product.ejemplo && <span className="rounded-full bg-frost px-2 py-0.5 normal-case tracking-normal">Ejemplo</span>}
        </div>
        <h3 className="text-xl font-bold leading-tight">{product.name}</h3>
        <p className="text-sm text-steel">{product.short}</p>
        {facts.length > 0 && <p className="text-sm font-semibold text-ink/80">{facts.join(" · ")}</p>}
        <span className="mt-auto flex items-center gap-1 pt-2 text-sm font-bold text-brand">
          Ver ficha <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
