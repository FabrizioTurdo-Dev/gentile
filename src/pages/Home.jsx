import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, Ruler, Clock, MapPin, Mail, MessageCircle, ChevronDown, Factory } from "lucide-react";
import { site, stats, clients, benefits, projects, conditions, faqs, mapEmbedUrl, mapDirectionsUrl, whatsappUrl } from "../data/site.js";
import { categories, products } from "../data/catalog.js";
import PhotoSlot from "../components/PhotoSlot.jsx";
import ProductCard from "../components/ProductCard.jsx";
import WhatsAppButton from "../components/WhatsAppButton.jsx";
import ContactForm from "../components/ContactForm.jsx";
import portadaVideo from "../assets/gentile/portada-conservadoras.mp4";
import portadaPoster from "../assets/gentile/portada-poster.webp";
import planta from "../assets/gentile/planta.webp";
import portadaFondo from "../assets/gentile/glicol-empotrada.webp";

// Video vertical de una línea de conservadoras. Con movimiento reducido no arranca
// solo: queda la primera imagen y los controles para reproducirlo.
function HeroVideo() {
  const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  return (
    <figure className="relative mx-auto w-full max-w-sm overflow-hidden rounded-card border border-paper/15 lg:mr-0">
      <video
        className="aspect-[4/5] w-full object-cover"
        src={portadaVideo}
        poster={portadaPoster}
        autoPlay={!reduce}
        controls={reduce}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Video: una línea de conservadoras Gentile en una heladería"
      />
      <figcaption className="pointer-events-none absolute inset-x-3 bottom-3 w-fit rounded-card bg-ink/75 px-3 py-1.5 text-xs font-semibold text-paper">
        Conservadoras Gentile en una heladería
      </figcaption>
    </figure>
  );
}

function SectionHead({ eyebrow, title, text, light = false }) {
  return (
    <div className="max-w-2xl space-y-3">
      <p className={`eyebrow ${light ? "!text-gold" : ""}`}>{eyebrow}</p>
      <h2 className={`text-4xl font-bold leading-[1.05] sm:text-5xl ${light ? "text-paper" : ""}`}>{title}</h2>
      {text && <p className={`text-lg ${light ? "text-frost/80" : "text-steel"}`}>{text}</p>}
    </div>
  );
}

// Corte de una conservadora: el pote rodeado por el baño de glicol.
function GlicolDiagram() {
  return (
    <figure className="rounded-card border border-line bg-paper p-6">
      <svg viewBox="0 0 360 230" className="w-full" role="img" aria-labelledby="diag-title">
        <title id="diag-title">Corte de una conservadora: cada pote queda rodeado por el baño de glicol</title>
        <rect x="20" y="40" width="320" height="170" rx="6" fill="var(--color-frost)" stroke="var(--color-line)" strokeWidth="2" />
        <rect x="34" y="70" width="292" height="126" rx="4" fill="var(--color-brand-soft)" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={56 + i * 92} y="56" width="64" height="118" rx="3" fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth="2" />
            <rect x={60 + i * 92} y="70" width="56" height="100" rx="2" fill="#f3dcc4" />
          </g>
        ))}
        {[80, 110, 140, 170].map((y) => (
          <path key={y} d={`M40 ${y} q8 -6 16 0 M128 ${y} q6 -6 12 0 M220 ${y} q6 -6 12 0 M312 ${y} q6 -6 10 0`} fill="none" stroke="var(--color-brand)" strokeWidth="1.5" opacity=".55" />
        ))}
        <text x="180" y="28" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--color-ink)">Potes de helado</text>
        <line x1="180" y1="33" x2="180" y2="54" stroke="var(--color-ink)" strokeWidth="1" />
        <text x="180" y="224" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--color-brand-dark)">Baño de glicol que rodea cada pote</text>
      </svg>
      <figcaption className="mt-3 text-sm text-steel">
        El glicol es un anticongelante que acumula frío. Rodea cada pote y amortigua los cambios de temperatura: es un baño María, pero al revés.
      </figcaption>
    </figure>
  );
}

function Faq({ q, a }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-b border-line">
      <button type="button" className="flex w-full items-center justify-between gap-4 py-5 text-left text-lg font-semibold transition hover:text-brand" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        {q}
        <ChevronDown className={`shrink-0 transition ${open ? "rotate-180" : ""}`} aria-hidden="true" />
      </button>
      <p id={id} hidden={!open} className="max-w-prose pb-5 text-steel">{a}</p>
    </div>
  );
}

const conditionIcons = [ShieldCheck, Clock, Truck, Ruler];

// Tarjeta de una línea de productos. La principal va en oscuro con la foto grande; las
// demás llevan una foto chica al costado, si la hay.
function CategoryCard({ c }) {
  const cta = (
    <span className={`flex items-center gap-1 text-sm font-bold ${c.featured ? "text-paper" : "text-brand"}`}>
      {c.comingSoon ? "Avisame cuando lleguen" : "Ver modelos"} <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
    </span>
  );

  if (c.featured) {
    return (
      <Link to={`/productos/${c.slug}`} className="group flex flex-col justify-between gap-6 rounded-card border border-ink bg-ink p-6 text-paper transition md:col-span-2 lg:col-span-1 lg:row-span-2">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-gold">{c.origin}</p>
          <h3 className="text-3xl font-bold leading-tight">{c.name}</h3>
          <p className="text-frost/80">{c.short}</p>
        </div>
        {/* La foto va en absoluto: en Safari, una imagen con h-full dentro de una caja
            con aspect-ratio agranda la caja y la página queda miles de px de ancho. */}
        {c.image && (
          <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-paper">
            <img src={c.image} alt={`Una de nuestras ${c.name.toLowerCase()}`} loading="lazy" className="absolute inset-0 size-full object-contain p-6" />
          </div>
        )}
        {cta}
      </Link>
    );
  }

  const cover = c.imageFit === "cover";
  return (
    <Link to={`/productos/${c.slug}`} className="group flex gap-5 rounded-card border border-line p-6 transition hover:border-brand">
      <div className="flex flex-1 flex-col justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-brand">{c.origin}</p>
          <h3 className="text-2xl font-bold leading-tight">{c.name}</h3>
          <p className="text-steel">{c.short}</p>
        </div>
        {cta}
      </div>
      {c.image && (
        <div className={`size-20 shrink-0 overflow-hidden rounded-card border border-line bg-frost sm:size-24 ${cover ? "" : "p-2"}`}>
          <img src={c.image} alt="" loading="lazy" className={`h-full w-full ${cover ? "object-cover" : "object-contain mix-blend-multiply"}`} />
        </div>
      )}
    </Link>
  );
}

export default function Home() {
  const featured = products.filter((p) => p.featured);
  return (
    <>
      {/* Portada: foto de las tapas de fondo (pedido de Lucas, 02/12/2026), oscurecida para
          que el texto se lea. En celular la capa es pareja; en compu se aclara hacia el video. */}
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        <img src={portadaFondo} alt="" aria-hidden="true" fetchPriority="high" className="absolute inset-0 -z-20 size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-b from-ink/70 via-ink/60 to-ink/90 lg:bg-linear-to-r lg:from-ink/90 lg:via-ink/75 lg:to-ink/55" />
        <div className="container-page grid items-center gap-10 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
          <div className="space-y-6">
            <p className="eyebrow !text-gold">Fabricantes hace {site.years} años · Lomas del Mirador</p>
            <h1 className="text-5xl font-bold leading-[1.02] lg:text-6xl">
              Tu helado, igual de cremoso en la primera bocha y en la última.
            </h1>
            <p className="max-w-xl text-lg text-frost/90">
              Fabricamos conservadoras de glicol en Lomas del Mirador. El frío rodea cada pote, no se escapa cuando abrís la tapa y aguanta horas si se corta la luz.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/productos/conservadoras-glicol" className="inline-flex items-center gap-2 rounded-card bg-paper px-5 py-3 font-semibold text-ink transition hover:bg-brand-soft active:translate-y-px">
                Ver conservadoras <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <WhatsAppButton message="Hola, quiero consultar por una conservadora de glicol." />
            </div>
          </div>
          <HeroVideo />
        </div>
      </section>

      {/* Clientes */}
      <section className="border-b border-line bg-frost">
        <div className="container-page flex flex-col gap-4 py-8 lg:flex-row lg:items-center lg:gap-10">
          <p className="shrink-0 text-sm font-bold uppercase tracking-widest text-steel">Confían en nosotros</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2">
            {clients.map((c) => (
              <li key={c} className="font-display text-xl font-bold text-ink/70">{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Números */}
      <section className="container-page grid grid-cols-2 gap-x-6 gap-y-10 py-16 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.unit} className="space-y-1 border-l-2 border-gold pl-4">
            <p className="font-display text-5xl font-bold leading-none">
              {s.value} <span className="block text-2xl text-brand">{s.unit}</span>
            </p>
            <p className="text-sm text-steel">{s.label}</p>
          </div>
        ))}
      </section>

      {/* Por qué glicol */}
      <section id="glicol" className="bg-frost py-20">
        <div className="container-page space-y-12">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <SectionHead
              eyebrow="Por qué glicol"
              title="Abrís la tapa cien veces por día. El helado no se tiene que enterar."
              text="Una exhibidora de basquetes enfría con aire: cada vez que abrís, el helado se ablanda y se vuelve a congelar. En una conservadora de glicol, el frío rodea cada pote y no se escapa."
            />
            <GlicolDiagram />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b) => (
              <li key={b.title} className="rounded-card border border-line bg-paper p-5">
                <h3 className="mb-1.5 text-xl font-bold">{b.title}</h3>
                <p className="text-sm text-steel">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Líneas de producto */}
      <section className="container-page space-y-10 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead eyebrow="Productos" title="Equipos para cada parte de tu heladería" />
          <Link to="/productos" className="inline-flex items-center gap-1 font-bold text-brand">Ver todo el catálogo <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => <CategoryCard key={c.slug} c={c} />)}
        </div>
        <div className="space-y-5 pt-6">
          <h3 className="text-2xl font-bold">Los más pedidos</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

      {/* Condiciones: justo después de los productos, que es cuando se decide la compra */}
      <section className="border-y border-line bg-frost py-14">
        <ul className="container-page grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {conditions.map((c, i) => {
            const Icon = conditionIcons[i];
            return (
              <li key={c.title} className="space-y-2">
                <Icon className="text-brand" aria-hidden="true" />
                <h3 className="text-xl font-bold">{c.title}</h3>
                <p className="text-sm text-steel">{c.text}</p>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Proyectos */}
      <section id="proyectos" className="bg-ink py-20 text-paper">
        <div className="container-page space-y-10">
          <SectionHead light eyebrow="Proyectos" title="Heladerías que ya trabajan con Gentile" text="Algunas de las instalaciones que hicimos en los últimos años." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((p) => (
              <article key={p.client} className="overflow-hidden rounded-card border border-paper/15">
                {p.image ? (
                  <img src={p.image} alt={`Heladería ${p.client}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                ) : (
                  <PhotoSlot label={`Foto: ${p.client}`} className="aspect-[4/3] rounded-none border-0" />
                )}
                <div className="space-y-1 p-5">
                  <h3 className="text-2xl font-bold">{p.client}</h3>
                  {(p.place || p.year) && <p className="text-sm text-frost/70">{[p.place, p.year].filter(Boolean).join(" · ")}</p>}
                  <p className="text-frost/90">{p.equipment}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Empresa */}
      <section id="empresa" className="container-page grid gap-12 py-20 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <SectionHead eyebrow="Empresa" title="Tres generaciones fabricando frío para heladerías" />
          <div className="space-y-4 text-steel">
            <p>Todo empezó con Julio Samuel, que fabricaba moldes para quesos y leche y trabajó para empresas como Mastellone en sus comienzos.</p>
            <p>Luis Samuel estudió refrigeración y empezó a fabricar conservadoras para helado. Los modelos de entonces necesitaban instalación y eran difíciles de enviar al interior o exportar, así que diseñó el modelo actual: con motor incorporado, se enchufa y funciona.</p>
            <p>Hoy, en la tercera generación, seguimos fabricando en nuestra planta de Lomas del Mirador: cortamos, plegamos e inyectamos la chapa, y armamos e instalamos los equipos de frío.</p>
          </div>
          <dl className="grid grid-cols-3 gap-4 border-t border-line pt-6">
            <div><dt className="text-sm text-steel">Planta</dt><dd className="text-2xl font-bold">350 m²</dd></div>
            <div><dt className="text-sm text-steel">Equipo</dt><dd className="text-2xl font-bold">13 personas</dd></div>
            <div><dt className="text-sm text-steel">Generaciones</dt><dd className="text-2xl font-bold">3</dd></div>
          </dl>
        </div>
        <div className="space-y-5">
          <figure className="space-y-2">
            <img src={planta} alt="Tapas de conservadoras en fabricación" loading="lazy" className="aspect-[4/3] w-full rounded-card object-cover" />
            <figcaption className="text-sm text-steel">Tapas de conservadoras en fabricación.</figcaption>
          </figure>
          <div className="flex gap-4 rounded-card border border-brand bg-brand-soft p-6">
            <Factory className="mt-1 shrink-0 text-brand-dark" aria-hidden="true" />
            <div className="space-y-2">
              <h3 className="text-2xl font-bold">¿Estás armando una fábrica de helado?</h3>
              <p className="text-ink/80">Además de los equipos, te asesoramos para armar la fábrica completa: qué máquinas necesitás, cómo distribuirlas y cómo conservar la producción.</p>
              <WhatsAppButton message="Hola, quiero asesoramiento para armar una fábrica de helado." className="mt-2">Pedir asesoramiento</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section id="preguntas" className="container-page grid gap-10 border-t border-line py-20 lg:grid-cols-[1fr_1.4fr]">
        <SectionHead eyebrow="Preguntas frecuentes" title="Lo que nos preguntan siempre" />
        <div className="border-t border-line">
          {faqs.map((f) => <Faq key={f.q} {...f} />)}
        </div>
      </section>

      {/* Contacto: formulario a la izquierda, canales y mapa a la derecha */}
      <section id="contacto" className="border-t border-line bg-frost py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div className="space-y-6">
            <SectionHead
              eyebrow="Contacto"
              title="Contanos qué necesitás"
              text={`Te respondemos de ${site.hours.charAt(0).toLowerCase() + site.hours.slice(1)}. Si es urgente, escribinos por WhatsApp.`}
            />
            <ContactForm />
          </div>
          <div className="space-y-6 lg:pt-4">
            <ul className="space-y-4 text-lg">
              <li className="flex gap-3">
                <MessageCircle className="mt-1 shrink-0 text-whatsapp" aria-hidden="true" />
                <a href={whatsappUrl("Hola, quiero hacer una consulta.")} target="_blank" rel="noreferrer" className="underline decoration-line underline-offset-4 transition hover:text-brand hover:decoration-brand">WhatsApp {site.whatsappLabel}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="break-all underline decoration-line underline-offset-4 transition hover:text-brand hover:decoration-brand">{site.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                <span>
                  <a href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-line underline-offset-4 transition hover:text-brand hover:decoration-brand">{site.address}</a>. Podés visitar la fábrica.
                </span>
              </li>
              <li className="flex gap-3"><Clock className="mt-1 shrink-0 text-brand" aria-hidden="true" />{site.hours}</li>
            </ul>
            <WhatsAppButton className="w-full sm:w-auto" />
            <div className="space-y-2">
              <iframe
                title={`Mapa de la fábrica: ${site.address}`}
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="aspect-[16/9] w-full rounded-card border border-line"
              />
              <a href={mapDirectionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-bold text-brand">
                Cómo llegar <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
