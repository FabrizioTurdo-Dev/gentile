import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { pendingProducts } from "../data/catalog.js";

// Aviso de la vista previa: lleva a la lista de fichas que hay que completar.
export default function PreviewBanner() {
  const n = pendingProducts.length;
  return (
    <Link to="/revisar" className="group block bg-ink px-5 py-2 text-center text-sm text-frost transition hover:bg-brand-dark">
      <strong className="font-semibold">Vista previa para Tecnotermica.</strong>{" "}
      {n === 1 ? "Hay 1 ficha para completar." : `Hay ${n} fichas para completar.`}{" "}
      <span className="inline-flex items-center gap-1 whitespace-nowrap font-semibold text-gold underline underline-offset-4">
        Ver cuáles <ArrowRight size={14} className="transition group-hover:translate-x-0.5" aria-hidden="true" />
      </span>
    </Link>
  );
}
