import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search, ChevronRight } from "lucide-react";
import { categories, products } from "../data/catalog.js";
import ProductCard from "../components/ProductCard.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";

const normalize = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

// Vista de catálogo: todos los productos, o los de una categoría si viene `category`.
export function CatalogView({ category }) {
  const [query, setQuery] = useState("");
  const [potes, setPotes] = useState(null);

  const base = category ? products.filter((p) => p.category === category.slug) : products;
  const poteOptions = [...new Set(base.map((p) => p.specs?.potes).filter(Boolean))].sort((a, b) => a - b);

  const list = useMemo(() => {
    const q = normalize(query.trim());
    return base.filter((p) =>
      (!q || normalize(`${p.name} ${p.line} ${p.short}`).includes(q)) &&
      (!potes || p.specs?.potes === potes));
  }, [base, query, potes]);

  return (
    <>
      <section className="border-b border-line bg-frost">
        <div className="container-page space-y-4 py-12">
          <nav className="flex items-center gap-1 text-sm text-steel" aria-label="Ubicación">
            <Link to="/" className="hover:text-brand">Inicio</Link>
            <ChevronRight size={14} aria-hidden="true" />
            {category ? <Link to="/productos" className="hover:text-brand">Productos</Link> : <span>Productos</span>}
            {category && (<><ChevronRight size={14} aria-hidden="true" /><span>{category.name}</span></>)}
          </nav>
          {category && <p className="eyebrow">{category.origin}</p>}
          <h1 className="text-5xl font-extrabold leading-none sm:text-6xl">{category ? category.name : "Catálogo de productos"}</h1>
          <p className="max-w-2xl text-lg text-steel">
            {category ? category.intro : "Conservadoras de glicol y de frío directo, exhibidoras de fabricación propia y la línea FAM."}
          </p>
        </div>
      </section>

      <section className="container-page grid gap-10 py-12 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-8">
          <div>
            <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-steel">Categorías</h2>
            <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0">
              <li>
                <Link to="/productos" className={`block rounded-card px-3 py-2 font-semibold lg:rounded-none lg:border-l-2 ${!category ? "bg-ink text-paper lg:border-brand lg:bg-transparent lg:text-brand" : "bg-frost lg:border-line lg:bg-transparent hover:text-brand"}`}>
                  Todos
                </Link>
              </li>
              {categories.map((c) => {
                const active = category?.slug === c.slug;
                return (
                  <li key={c.slug}>
                    <Link to={`/productos/${c.slug}`} className={`block rounded-card px-3 py-2 font-semibold lg:rounded-none lg:border-l-2 ${active ? "bg-ink text-paper lg:border-brand lg:bg-transparent lg:text-brand" : "bg-frost lg:border-line lg:bg-transparent hover:text-brand"}`}>
                      {c.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          {poteOptions.length > 1 && (
            <div>
              <h2 className="mb-3 text-sm font-bold uppercase tracking-widest text-steel">Cantidad de potes</h2>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setPotes(null)} className={`rounded-card border px-3 py-1.5 text-sm font-semibold ${!potes ? "border-ink bg-ink text-paper" : "border-line hover:border-brand"}`}>Todas</button>
                {poteOptions.map((n) => (
                  <button key={n} onClick={() => setPotes(n)} className={`rounded-card border px-3 py-1.5 text-sm font-semibold ${potes === n ? "border-ink bg-ink text-paper" : "border-line hover:border-brand"}`}>{n}</button>
                ))}
              </div>
            </div>
          )}
        </aside>

        <div className="min-w-0 space-y-6">
          <label className="flex items-center gap-3 rounded-card border border-line px-4 py-3 focus-within:border-brand">
            <Search size={18} className="text-steel" aria-hidden="true" />
            <span className="sr-only">Buscar productos</span>
            <input
              id="buscar"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar por modelo, línea o cantidad de potes"
              className="w-full bg-transparent outline-none placeholder:text-steel/70"
            />
          </label>

          {category?.comingSoon ? (
            <div className="space-y-4 rounded-card border border-dashed border-line p-8">
              <p className="text-lg">Estos equipos todavía no llegaron. Dejanos tu consulta y te avisamos apenas estén disponibles.</p>
              <WhatsAppButton message="Hola, quiero que me avisen cuando lleguen los abatidores y freezers verticales.">Avisame cuando lleguen</WhatsAppButton>
            </div>
          ) : list.length ? (
            <>
              <p className="text-sm text-steel">{list.length} {list.length === 1 ? "modelo" : "modelos"}</p>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {list.map((p) => <ProductCard key={p.slug} product={p} />)}
              </div>
            </>
          ) : (
            <div className="space-y-4 rounded-card border border-dashed border-line p-8">
              <p className="text-lg">No encontramos modelos con esa búsqueda. Probá con otra palabra o consultanos directamente.</p>
              <WhatsAppButton />
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function Catalog() {
  return <CatalogView />;
}
