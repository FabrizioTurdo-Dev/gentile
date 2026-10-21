// Catálogo del MVP. Los modelos son DE EJEMPLO (ejemplo: true) hasta que llegue
// Fichas_Tecnicas_Glicol.xlsx completa. Los campos siguen las columnas de esa
// planilla para que la carga real sea directa.

export const categories = [
  {
    slug: "conservadoras-glicol",
    name: "Conservadoras de glicol",
    origin: "Fabricación propia",
    featured: true,
    short: "Baño de glicol alrededor de cada pote: temperatura estable, sin golpes térmicos y con autonomía ante cortes de luz.",
    intro: "Nuestro producto principal. Cada pote queda sumergido en un baño de glicol, un anticongelante que acumula frío y lo entrega de forma pareja. El helado se mantiene a la misma temperatura durante toda la jornada, aunque abras la tapa cien veces o se corte la luz.",
  },
  {
    slug: "conservadoras-frio-directo",
    name: "Conservadoras de frío directo",
    origin: "Fabricación propia",
    short: "Por fuera son iguales a las de glicol. Enfrían por contacto directo y son mucho más económicas.",
    intro: "La misma construcción y el mismo diseño que nuestras conservadoras de glicol, con un sistema de frío directo. Una opción más económica para empezar o para sumar capacidad.",
  },
  {
    slug: "exhibidoras",
    name: "Exhibidoras",
    origin: "Fabricación propia",
    short: "Para mostrar el helado en el mostrador con buena visibilidad y frío controlado.",
    intro: "Exhibidoras fabricadas en nuestra planta, pensadas para el mostrador de la heladería.",
  },
  {
    slug: "linea-fam",
    name: "Línea FAM",
    origin: "Distribuidores oficiales FAM",
    short: "Freezers comerciales, pozos de frío y conservadoras de FAM, con nuestro asesoramiento.",
    intro: "Somos distribuidores oficiales de FAM. Te asesoramos para elegir el equipo que complementa tu línea de conservadoras.",
  },
  {
    slug: "proximamente",
    name: "Abatidores y freezers verticales",
    origin: "Próximamente",
    comingSoon: true,
    short: "Nuevos equipos en camino. Consultanos y te avisamos cuando lleguen.",
    intro: "Estamos sumando abatidores, freezers verticales y nuevas exhibidoras. Escribinos y te avisamos apenas estén disponibles.",
  },
];

const glicolBase = {
  benefits: ["Baño de glicol alrededor de cada pote", "Control digital de temperatura", "Interior de acero inoxidable", "Motor incorporado: se enchufa y funciona"],
  customizable: "Cantidad de potes, medidas especiales y ploteo con la marca de la heladería",
  warranty: "12 meses",
  delivery: "15 días",
};

export const products = [
  {
    slug: "glicol-compacta-8", category: "conservadoras-glicol", ejemplo: true, featured: true,
    name: "Conservadora de glicol compacta 8 potes", line: "Compacta",
    short: "La medida justa para heladerías chicas o como línea de apoyo.",
    ...glicolBase,
    specs: { potes: 8, capacidadPote: 10, capacidadTotal: 80, frentes: "1 frente", tapa: "Rebatible", glicol: 70, autonomia: "Varias horas", alto: 95, ancho: 115, profundidad: 80, peso: 120, tension: "220 V monofásica", potencia: "1/3 HP", gas: "R404A", tempMin: -22, tempMax: -10, control: "Digital", exterior: "Acero inoxidable", interior: "Acero inoxidable", aislacion: "Poliuretano inyectado" },
  },
  {
    slug: "glicol-compacta-12", category: "conservadoras-glicol", ejemplo: true, featured: true,
    name: "Conservadora de glicol compacta 12 potes", line: "Compacta",
    short: "El modelo más pedido por las heladerías artesanales.",
    ...glicolBase,
    specs: { potes: 12, capacidadPote: 10, capacidadTotal: 120, frentes: "1 frente", tapa: "Rebatible", glicol: 100, autonomia: "Varias horas", alto: 95, ancho: 160, profundidad: 80, peso: 150, tension: "220 V monofásica", potencia: "1/2 HP", gas: "R404A", tempMin: -22, tempMax: -10, control: "Digital", exterior: "Acero inoxidable", interior: "Acero inoxidable", aislacion: "Poliuretano inyectado" },
  },
  {
    slug: "glicol-compacta-18", category: "conservadoras-glicol", ejemplo: true, featured: true,
    name: "Conservadora de glicol compacta 18 potes", line: "Compacta",
    short: "Para locales con mucha variedad de sabores.",
    ...glicolBase,
    specs: { potes: 18, capacidadPote: 10, capacidadTotal: 180, frentes: "1 frente", tapa: "Rebatible", glicol: 140, autonomia: "Varias horas", alto: 95, ancho: 230, profundidad: 80, peso: 210, tension: "220 V monofásica", potencia: "3/4 HP", gas: "R404A", tempMin: -22, tempMax: -10, control: "Digital", exterior: "Acero inoxidable", interior: "Acero inoxidable", aislacion: "Poliuretano inyectado" },
  },
  {
    slug: "glicol-compacta-24-doble", category: "conservadoras-glicol", ejemplo: true,
    name: "Conservadora de glicol 24 potes doble frente", line: "Doble frente",
    short: "Atención de los dos lados del mostrador para cadenas y locales de alto movimiento.",
    ...glicolBase,
    specs: { potes: 24, capacidadPote: 10, capacidadTotal: 240, frentes: "2 frentes", tapa: "Rebatible", glicol: 190, autonomia: "Varias horas", alto: 95, ancho: 170, profundidad: 140, peso: 280, tension: "220 V monofásica", potencia: "1 HP", gas: "R404A", tempMin: -22, tempMax: -10, control: "Digital", exterior: "Acero inoxidable", interior: "Acero inoxidable", aislacion: "Poliuretano inyectado" },
  },
  {
    slug: "frio-directo-12", category: "conservadoras-frio-directo", ejemplo: true,
    name: "Conservadora de frío directo 12 potes", line: "Frío directo",
    short: "El mismo diseño exterior que la de glicol, a un precio más accesible.",
    benefits: ["Misma construcción que la línea de glicol", "Más económica", "Motor incorporado"],
    customizable: glicolBase.customizable, warranty: "12 meses", delivery: "15 días",
    specs: { potes: 12, capacidadPote: 10, capacidadTotal: 120, frentes: "1 frente", tapa: "Rebatible", alto: 95, ancho: 160, profundidad: 80, peso: 130, tension: "220 V monofásica", potencia: "1/2 HP", gas: "R404A", control: "Digital", exterior: "Acero inoxidable", interior: "Acero inoxidable", aislacion: "Poliuretano inyectado" },
  },
  {
    slug: "frio-directo-8", category: "conservadoras-frio-directo", ejemplo: true,
    name: "Conservadora de frío directo 8 potes", line: "Frío directo",
    short: "Para empezar o sumar capacidad con una inversión menor.",
    benefits: ["Misma construcción que la línea de glicol", "Más económica", "Motor incorporado"],
    customizable: glicolBase.customizable, warranty: "12 meses", delivery: "15 días",
    specs: { potes: 8, capacidadPote: 10, capacidadTotal: 80, frentes: "1 frente", tapa: "Rebatible", alto: 95, ancho: 115, profundidad: 80, peso: 105, tension: "220 V monofásica", potencia: "1/3 HP", gas: "R404A", control: "Digital", exterior: "Acero inoxidable", interior: "Acero inoxidable", aislacion: "Poliuretano inyectado" },
  },
  {
    slug: "exhibidora-curva-12", category: "exhibidoras", ejemplo: true,
    name: "Exhibidora vidrio curvo 12 potes", line: "Exhibidora",
    short: "Vidrio curvo y buena iluminación para mostrar los sabores.",
    benefits: ["Vidrio curvo", "Iluminación interior", "Fabricación propia"],
    customizable: "Medidas y ploteo con la marca de la heladería", warranty: "12 meses", delivery: "15 días",
    specs: { potes: 12, frentes: "1 frente", alto: 125, ancho: 160, profundidad: 90, tension: "220 V monofásica", gas: "R404A", control: "Digital", exterior: "Acero inoxidable" },
  },
  {
    slug: "fam-freezer-horizontal", category: "linea-fam", ejemplo: true,
    name: "Freezer comercial horizontal FAM", line: "FAM",
    short: "Para guardar stock de helado en el depósito o la trastienda.",
    benefits: ["Marca FAM", "Distribuidores oficiales", "Asesoramiento para elegir la capacidad"],
    warranty: "Garantía oficial FAM", delivery: "Consultar",
    specs: { tension: "220 V monofásica" },
  },
  {
    slug: "fam-pozo-de-frio", category: "linea-fam", ejemplo: true,
    name: "Pozo de frío FAM", line: "FAM",
    short: "Para exhibir y conservar potes en el salón.",
    benefits: ["Marca FAM", "Distribuidores oficiales"],
    warranty: "Garantía oficial FAM", delivery: "Consultar",
    specs: { tension: "220 V monofásica" },
  },
];

// Grupos de la ficha, en el orden de la planilla técnica.
export const specGroups = [
  { title: "Capacidad", rows: [
    ["potes", "Cantidad de potes"], ["capacidadPote", "Capacidad por pote", "L"], ["capacidadTotal", "Capacidad total", "L"],
    ["frentes", "Frentes de atención"], ["tapa", "Tipo de tapa"], ["glicol", "Volumen de glicol", "L"], ["autonomia", "Autonomía ante corte de luz"],
  ] },
  { title: "Medidas", rows: [
    ["alto", "Alto", "cm"], ["ancho", "Ancho", "cm"], ["profundidad", "Profundidad", "cm"], ["peso", "Peso", "kg"],
  ] },
  { title: "Eléctrico y frío", rows: [
    ["tension", "Tensión"], ["potencia", "Potencia"], ["gas", "Gas refrigerante"],
    ["tempMin", "Temperatura mínima", "°C"], ["tempMax", "Temperatura máxima", "°C"], ["control", "Control de temperatura"],
  ] },
  { title: "Construcción", rows: [
    ["exterior", "Material exterior"], ["interior", "Material interior"], ["aislacion", "Aislación"],
  ] },
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const productsIn = (slug) => products.filter((p) => p.category === slug);
