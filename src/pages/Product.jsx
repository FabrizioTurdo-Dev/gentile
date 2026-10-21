import { Link, useParams } from "react-router-dom";
import { ChevronRight, Check, ShieldCheck, Clock, Ruler, FileText, Info } from "lucide-react";
import { getCategory, getProduct, productsIn, specGroups } from "../data/catalog.js";
import PhotoSlot from "../components/PhotoSlot.jsx";
import ProductCard from "../components/ProductCard.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";
import NotFound from "./NotFound.jsx";

export default function Product() {
  const { cat, slug } = useParams();
  const product = getProduct(slug);
  const category = getCategory(cat);
  if (!product || !category || product.category !== cat) return <NotFound />;

  const groups = specGroups
    .map((g) => ({ ...g, rows: g.rows.filter(([key]) => product.specs?.[key] != null) }))
    .filter((g) => g.rows.length);
  const related = productsIn(cat).filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <>
      <div className="container-page pt-8">
        <nav className="flex flex-wrap items-center gap-1 text-sm text-steel" aria-label="Ubicación">
          <Link to="/" className="hover:text-brand">Inicio</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to="/productos" className="hover:text-brand">Productos</Link>
          <ChevronRight size={14} aria-hidden="true" />
          <Link to={`/productos/${cat}`} className="hover:text-brand">{category.name}</Link>
        </nav>
      </div>

      <section className="container-page grid gap-10 py-8 lg:grid-cols-[1.15fr_1fr]">
        {product.image ? (
          <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-card border border-line bg-frost p-10">
            <img src={product.image} alt={product.name} className="h-full w-full object-contain" />
          </div>
        ) : (
          <div className="space-y-3">
            <PhotoSlot label="Foto principal del producto" className="aspect-[4/3]" />
            <div className="grid grid-cols-3 gap-3">
              <PhotoSlot label="Lateral" className="aspect-square" />
              <PhotoSlot label="Interior" className="aspect-square" />
              <PhotoSlot label="En uso" className="aspect-square" />
            </div>
          </div>
        )}

        <div className="space-y-6">
          {product.ejemplo && (
            <p className="flex gap-2 rounded-card border border-line bg-frost p-3 text-sm text-steel">
              <Info size={18} className="shrink-0 text-brand" aria-hidden="true" />
              Ficha de ejemplo. Los datos reales salen de la planilla técnica de cada modelo.
            </p>
          )}
          <div className="space-y-2">
            <p className="eyebrow">{category.origin} · {product.line}</p>
            <h1 className="text-4xl font-bold leading-tight sm:text-5xl">{product.name}</h1>
            <p className="text-lg text-steel">{product.short}</p>
          </div>

          {product.benefits?.length > 0 && (
            <ul className="space-y-2">
              {product.benefits.map((b) => (
                <li key={b} className="flex gap-2"><Check size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />{b}</li>
              ))}
            </ul>
          )}

          <div className="flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton message={`Hola, quiero consultar por la ${product.name}.`} className="flex-1">Consultar este modelo</WhatsAppButton>
            <WhatsAppButton message={`Hola, ¿me pasan el plano con medidas de la ${product.name}?`} className="flex-1 !bg-paper !text-ink border border-line hover:!bg-frost">
              Pedir plano con medidas
            </WhatsAppButton>
          </div>

          <dl className="grid grid-cols-1 gap-4 border-t border-line pt-6 sm:grid-cols-3">
            <div className="flex gap-2"><ShieldCheck size={20} className="shrink-0 text-brand" aria-hidden="true" /><div><dt className="text-xs text-steel">Garantía</dt><dd className="font-semibold">{product.warranty}</dd></div></div>
            <div className="flex gap-2"><Clock size={20} className="shrink-0 text-brand" aria-hidden="true" /><div><dt className="text-xs text-steel">Entrega</dt><dd className="font-semibold">{product.delivery}</dd></div></div>
            <div className="flex gap-2"><Ruler size={20} className="shrink-0 text-brand" aria-hidden="true" /><div><dt className="text-xs text-steel">A medida</dt><dd className="font-semibold">{product.customizable ? "Sí" : "No"}</dd></div></div>
          </dl>
          {product.customizable && <p className="text-sm text-steel">Personalizable: {product.customizable}.</p>}
        </div>
      </section>

      {product.models && (
        <section className="container-page space-y-6 pb-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-4xl font-bold">Modelos y medidas</h2>
            <span className="text-sm text-steel">Medidas exteriores</span>
          </div>
          <div className="overflow-x-auto rounded-card border border-line">
            <table className="w-full min-w-[520px] text-sm">
              <thead className="bg-frost text-left">
                <tr>
                  {product.models.columns.map(([key, label, unit]) => (
                    <th key={key} scope="col" className="px-5 py-3 font-semibold">{label}{unit ? ` (${unit})` : ""}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {product.models.rows.map((row) => (
                  <tr key={row.modelo} className="border-t border-line">
                    {product.models.columns.map(([key], i) => (
                      <td key={key} className={`px-5 py-3 tabular-nums ${i === 0 ? "font-semibold" : ""}`}>{row[key] ?? "—"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {groups.length > 0 && (
        <section className="border-t border-line bg-frost py-14">
          <div className="container-page space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-4xl font-bold">Ficha técnica</h2>
              <span className="flex items-center gap-2 text-sm text-steel"><FileText size={16} aria-hidden="true" />Ficha PDF disponible a pedido</span>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {groups.map((g) => (
                <div key={g.title} className="rounded-card border border-line bg-paper">
                  <h3 className="border-b border-line px-5 py-3 text-lg font-bold">{g.title}</h3>
                  <table className="w-full text-sm">
                    <tbody>
                      {g.rows.map(([key, label, unit]) => (
                        <tr key={key} className="border-b border-line last:border-0">
                          <th scope="row" className="px-5 py-2.5 text-left font-normal text-steel">{label}</th>
                          <td className="px-5 py-2.5 text-right font-semibold tabular-nums">{product.specs[key]}{unit ? ` ${unit}` : ""}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="container-page space-y-6 py-16">
          <h2 className="text-3xl font-bold">Otros modelos de {category.name.toLowerCase()}</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </>
  );
}
