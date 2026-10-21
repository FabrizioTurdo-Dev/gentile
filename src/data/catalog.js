import exhibidoraVerticalBaja from "../assets/fam/exhibidora-vertical-baja.webp";
import exhibidoraVerticalMedia from "../assets/fam/exhibidora-vertical-media.webp";
import freezerComercial from "../assets/fam/freezer-comercial.webp";
import freezerFamiliar from "../assets/fam/freezer-familiar.webp";
import islaDeFrio from "../assets/fam/isla-de-frio.webp";
import pozosDeFrio from "../assets/fam/pozos-de-frio.webp";
import conservadoraCongelados from "../assets/fam/conservadora-congelados.webp";
import exhibidorPlanoInclinado from "../assets/fam/exhibidor-plano-inclinado.webp";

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
    short: "Exhibidoras verticales, freezers, islas y pozos de frío y conservadoras de FAM, con nuestro asesoramiento.",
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

const famImg = {
  exhibidoraVerticalBaja, exhibidoraVerticalMedia, freezerComercial, freezerFamiliar,
  islaDeFrio, pozosDeFrio, conservadoraCongelados, exhibidorPlanoInclinado,
};

// Construcción común a toda la línea FAM, según la primera página de su catálogo.
const famBase = {
  benefits: ["Distribuidores oficiales FAM", "Aislación de poliuretano expandido de 40 kg/m³", "Evaporador con caño de cobre", "Tanque interior galvanizado"],
  warranty: "Garantía oficial FAM", delivery: "Consultar",
  specs: {
    exterior: "Chapa de acero prepintada blanca o acero inoxidable",
    interior: "Tanque galvanizado",
    aislacion: "Poliuretano expandido, 40 kg/m³",
    evaporador: "Caño de cobre",
    tapas: "Plástico inyectado con poliuretano o cristal",
    condensadora: "Estática o dinámica",
  },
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
  // Línea FAM: datos del "Catalogo FAMe Gentile.pdf" (21/10/2026). Medidas exteriores en cm.
  {
    slug: "fam-exhibidora-vertical-baja", category: "linea-fam", image: famImg.exhibidoraVerticalBaja,
    name: "Exhibidora vertical baja temperatura FAM", line: "Exhibidoras verticales",
    short: "Puerta de vidrio para exhibir productos congelados, con condensación estática o dinámica.",
    ...famBase,
    models: {
      columns: [["modelo", "Modelo"], ["frente", "Frente", "cm"], ["alto", "Alto", "cm"], ["profundidad", "Prof.", "cm"], ["capacidad", "Capacidad", "L"], ["condensacion", "Condensación"]],
      rows: [
        { modelo: "FAM420BT", frente: 64, alto: 185, profundidad: 60, capacidad: 333, condensacion: "Estática" },
        { modelo: "FAM420BTDIN", frente: 64, alto: 185, profundidad: 60, capacidad: 333, condensacion: "Dinámica" },
      ],
    },
  },
  {
    slug: "fam-exhibidora-vertical-media", category: "linea-fam", image: famImg.exhibidoraVerticalMedia,
    name: "Exhibidora vertical media temperatura FAM", line: "Exhibidoras verticales",
    short: "Una o dos puertas de vidrio para productos refrigerados, de 110 a 750 litros.",
    ...famBase,
    models: {
      columns: [["modelo", "Modelo"], ["frente", "Frente", "cm"], ["alto", "Alto", "cm"], ["profundidad", "Prof.", "cm"], ["capacidad", "Capacidad", "L"]],
      rows: [
        { modelo: "FAM750MT", frente: 100, alto: 204, profundidad: 70, capacidad: 750 },
        { modelo: "FAM520MT", frente: 71.5, alto: 198, profundidad: 61, capacidad: 490 },
        { modelo: "FAM420MT", frente: 64, alto: 185, profundidad: 61, capacidad: 395 },
        { modelo: "FAM320MT", frente: 56, alto: 175, profundidad: 61, capacidad: 318 },
        { modelo: "FAM110MT", frente: 49, alto: 82.5, profundidad: 56, capacidad: 110 },
      ],
    },
  },
  {
    slug: "fam-freezer-comercial", category: "linea-fam", image: famImg.freezerComercial,
    name: "Freezer comercial FAM", line: "Freezers",
    short: "Freezer horizontal para guardar el stock de helado en el depósito, de 410 a 1250 litros.",
    ...famBase,
    models: {
      columns: [["modelo", "Modelo"], ["frente", "Frente", "cm"], ["alto", "Alto", "cm"], ["profundidad", "Prof.", "cm"], ["capacidad", "Volumen", "L"]],
      rows: [
        { modelo: "F_410DG", frente: 132, alto: 93, profundidad: 61, capacidad: 410 },
        { modelo: "F_510DG", frente: 160, alto: 93, profundidad: 61, capacidad: 510 },
        { modelo: "F_600DG", frente: 208, alto: 93, profundidad: 61, capacidad: 630 },
        { modelo: "F_800DG", frente: 208, alto: 108, profundidad: 61, capacidad: 810 },
        { modelo: "F_1200DG", frente: 207, alto: 107, profundidad: 90, capacidad: 1250 },
      ],
    },
  },
  {
    slug: "fam-freezer-familiar", category: "linea-fam", image: famImg.freezerFamiliar,
    name: "Freezer familiar FAM", line: "Freezers",
    short: "Freezer horizontal compacto, de 145 a 406 litros.",
    ...famBase,
    models: {
      columns: [["modelo", "Modelo"], ["frente", "Frente", "cm"], ["alto", "Alto", "cm"], ["profundidad", "Prof.", "cm"], ["capacidad", "Volumen", "L"]],
      rows: [
        { modelo: "F_150DG", frente: 61, alto: 93, profundidad: 61, capacidad: 145 },
        { modelo: "F_240DG", frente: 85, alto: 93, profundidad: 61, capacidad: 233 },
        { modelo: "F_310DG", frente: 108, alto: 93, profundidad: 61, capacidad: 314 },
        { modelo: "F_410DG", frente: 132, alto: 93, profundidad: 68, capacidad: 406 },
      ],
    },
  },
  {
    slug: "fam-isla-de-frio", category: "linea-fam", image: famImg.islaDeFrio,
    name: "Isla de frío FAM", line: "Islas y pozos de frío",
    short: "Tapas de cristal y luz LED interior para exhibir en el salón. 1000 litros.",
    ...famBase,
    benefits: ["Luz LED interior", ...famBase.benefits],
    models: {
      columns: [["modelo", "Modelo"], ["frente", "Frente", "cm"], ["alto", "Alto", "cm"], ["profundidad", "Prof.", "cm"], ["capacidad", "Capacidad", "L"]],
      rows: [
        { modelo: "FAM42TC", frente: 208, alto: 80, profundidad: 88, capacidad: 1000 },
      ],
    },
  },
  {
    slug: "fam-pozos-de-frio", category: "linea-fam", image: famImg.pozosDeFrio,
    name: "Pozo de frío FAM", line: "Islas y pozos de frío",
    short: "Para conservar baldes de helado: 46 o 66 baldes.",
    ...famBase,
    models: {
      columns: [["modelo", "Modelo"], ["frente", "Frente", "cm"], ["alto", "Alto", "cm"], ["profundidad", "Prof.", "cm"], ["capacidad", "Capacidad", "L"], ["baldes", "Baldes"]],
      rows: [
        { modelo: "FAM46TA", frente: 210, alto: 108, profundidad: 61, capacidad: 800, baldes: 46 },
        { modelo: "FAM66TA", frente: 210, alto: 108, profundidad: 88, capacidad: 1200, baldes: 66 },
      ],
    },
  },
  {
    slug: "fam-conservadora-congelados", category: "linea-fam", image: famImg.conservadoraCongelados,
    name: "Conservadora para congelados FAM", line: "Conservadoras",
    short: "De 6 a 30 baldes, con exterior blanco o de acero inoxidable.",
    ...famBase,
    customizable: "Personalización o ploteo de la unidad",
    models: {
      columns: [["modelo", "Modelo"], ["frente", "Frente", "cm"], ["alto", "Alto", "cm"], ["profundidad", "Prof.", "cm"], ["baldes", "Baldes"], ["exterior", "Exterior"]],
      rows: [
        { modelo: "FAM 6", frente: 61, alto: 87, profundidad: 61, baldes: 6, exterior: "Blanco" },
        { modelo: "FAM10", frente: 85, alto: 87, profundidad: 61, baldes: 10, exterior: "Blanco" },
        { modelo: "FAM14", frente: 108, alto: 87, profundidad: 61, baldes: 14, exterior: "Blanco" },
        { modelo: "FAM18", frente: 132, alto: 87, profundidad: 61, baldes: 18, exterior: "Blanco" },
        { modelo: "FAM22", frente: 159, alto: 87, profundidad: 61, baldes: 22, exterior: "Blanco" },
        { modelo: "FAM22_I", frente: 159, alto: 87, profundidad: 61, baldes: 22, exterior: "Acero inox." },
        { modelo: "FAM30", frente: 207, alto: 87, profundidad: 61, baldes: 30, exterior: "Blanco" },
        { modelo: "FAM30_I", frente: 207, alto: 87, profundidad: 61, baldes: 30, exterior: "Acero inox." },
      ],
    },
  },
  {
    slug: "fam-exhibidor-plano-inclinado", category: "linea-fam", image: famImg.exhibidorPlanoInclinado,
    name: "Exhibidor de plano inclinado FAM", line: "Exhibidores",
    short: "Tapas de vidrio curvo deslizantes para mostrar el producto, en tres frentes.",
    ...famBase,
    customizable: "Personalización o ploteo de la unidad",
    models: {
      columns: [["modelo", "Modelo"], ["frente", "Frente", "cm"], ["alto", "Alto", "cm"], ["profundidad", "Prof.", "cm"]],
      rows: [
        { modelo: "FAMI220", frente: 85, alto: 87, profundidad: 61 },
        { modelo: "FAMI355", frente: 108, alto: 87, profundidad: 61 },
        { modelo: "FAMI555", frente: 160, alto: 87, profundidad: 61 },
      ],
    },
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
    ["evaporador", "Evaporador"], ["tapas", "Tapas"], ["condensadora", "Unidad condensadora"],
  ] },
];

export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const productsIn = (slug) => products.filter((p) => p.category === slug);
