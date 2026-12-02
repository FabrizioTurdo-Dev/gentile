import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ChevronRight, Check, ShieldCheck, Clock, Ruler, FileText, Info } from "lucide-react";
import { getCategory, getProduct, productsIn, specGroups } from "../data/catalog.js";
import PhotoSlot from "../components/PhotoSlot.jsx";
import ProductCard from "../components/ProductCard.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";
import { preview, devWhatsappUrl } from "../data/site.js";
import NotFound from "./NotFound.jsx";

// Foto principal y miniaturas. Las fotos de estudio se ven enteras y con margen;
// las tomadas en el lugar ocupan todo el recuadro.
function Gallery({ product }) {
  const photos = [
    { src: product.image, alt: product.name, fit: product.imageFit },
    ...(product.gallery ?? []),
  ];
  const [current, setCurrent] = useState(0);
  const photo = photos[current];
  const studio = photo.fit !== "cover";
  return (
    <div className="space-y-3">
      <div className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-card border border-line bg-frost ${studio ? "p-10" : ""}`}>
        <img src={photo.src} alt={photo.alt} className={`h-full w-full object-contain ${studio ? "mix-blend-multiply" : ""}`} />
      </div>
      {photos.length > 1 && (
        // Todas las miniaturas en una fila: con 5 fotos, 5 columnas (antes la quinta quedaba sola abajo).
        <ul className={`grid gap-2 sm:gap-3 ${photos.length >= 5 ? "grid-cols-5" : "grid-cols-4"}`}>
          {photos.map((p, i) => (
            <li key={p.src}>
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-pressed={i === current}
                aria-label={`Ver foto: ${p.alt}`}
                className={`block aspect-square w-full overflow-hidden rounded-card border-2 bg-frost transition ${i === current ? "border-brand" : "border-transparent hover:border-line"}`}
              >
                <img src={p.src} alt="" loading="lazy" className={`h-full w-full ${p.fit === "cover" ? "object-cover" : "object-contain p-2 mix-blend-multiply"}`} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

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
          // key: al pasar a otro producto vuelve a la primera foto
          <Gallery key={product.slug} product={product} />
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
          {preview && product.revisar ? (
            // Solo en la vista previa: qué le falta a esta ficha, para que Lucas lo complete.
            <div className="flex gap-2 rounded-card border border-gold/60 bg-brand-soft p-3 text-sm">
              <Info size={18} className="mt-0.5 shrink-0 text-brand-dark" aria-hidden="true" />
              <div className="space-y-1.5">
                <p><strong className="font-semibold">Para revisar:</strong> {product.revisar}</p>
                <p className="flex flex-wrap gap-x-4 gap-y-1 font-semibold">
                  <a href={devWhatsappUrl(`Hola Fabrizio, sobre la ficha "${product.name}": `)} target="_blank" rel="noopener noreferrer" className="text-brand underline underline-offset-4 hover:text-brand-dark">
                    Mandar corrección
                  </a>
                  <Link to="/revisar" className="text-brand underline underline-offset-4 hover:text-brand-dark">Ver todas las fichas para revisar</Link>
                </p>
              </div>
            </div>
          ) : product.ejemplo && (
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
            <WhatsAppButton message={`Hola, ¿me pasan el plano con medidas de la ${product.name}?`} className="flex-1 whitespace-nowrap !bg-paper !text-ink border border-line hover:!bg-frost">
              Pedir el plano
            </WhatsAppButton>
          </div>

          {/* Tres datos en una fila también en celular: el ícono va arriba para que entren */}
          <dl className="grid grid-cols-3 gap-4 border-t border-line pt-6">
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-2"><ShieldCheck size={20} className="shrink-0 text-brand" aria-hidden="true" /><div><dt className="text-xs text-steel">Garantía</dt><dd className="font-semibold">{product.warranty}</dd></div></div>
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-2"><Clock size={20} className="shrink-0 text-brand" aria-hidden="true" /><div><dt className="text-xs text-steel">Entrega</dt><dd className="font-semibold">{product.delivery}</dd></div></div>
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-2"><Ruler size={20} className="shrink-0 text-brand" aria-hidden="true" /><div><dt className="text-xs text-steel">A medida</dt><dd className="font-semibold">{product.customizable ? "Sí" : "Consultar"}</dd></div></div>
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
                {product.models.rows.map((row, r) => (
                  <tr key={row.modelo ?? r} className="border-t border-line">
                    {product.models.columns.map(([key], i) => (
                      <td key={key} className={`px-5 py-3 tabular-nums ${i === 0 ? "font-semibold" : ""}`}>{typeof row[key] === "number" ? row[key].toLocaleString("es-AR") : (row[key] ?? "—")}</td>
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
