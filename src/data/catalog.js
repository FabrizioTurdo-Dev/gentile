import exhibidoraVerticalBaja from "../assets/fam/exhibidora-vertical-baja.webp";
import exhibidoraVerticalMedia from "../assets/fam/exhibidora-vertical-media.webp";
import freezerComercial from "../assets/fam/freezer-comercial.webp";
import freezerFamiliar from "../assets/fam/freezer-familiar.webp";
import islaDeFrio from "../assets/fam/isla-de-frio.webp";
import pozosDeFrio from "../assets/fam/pozos-de-frio.webp";
import conservadoraCongelados from "../assets/fam/conservadora-congelados.webp";
import exhibidorPlanoInclinado from "../assets/fam/exhibidor-plano-inclinado.webp";
// Fotos de la carpeta Contenido (llegaron entre el 04 y el 25/11/2026).
import glicolEstudio from "../assets/gentile/glicol-doble-fila-estudio.webp";
import glicolMirage from "../assets/gentile/glicol-doble-fila-mirage.webp";
import glicolCafe from "../assets/gentile/glicol-12-cafe.webp";
import glicolFabricacion from "../assets/gentile/glicol-fabricacion.webp";
import glicolEmpotrada from "../assets/gentile/glicol-empotrada.webp";
// Única foto de una conservadora en línea (en blanco y negro, de una pieza de Instagram).
import glicolEnLinea from "../assets/gentile/glicol-en-linea.webp";
import exhibidora from "../assets/gentile/exhibidora.webp";
import exhibidoraLogo from "../assets/gentile/exhibidora-logo.webp";
import exhibidoraChungo from "../assets/gentile/exhibidora-chungo.webp";
import abatidor from "../assets/gentile/abatidor.webp";
import abatidorBandejas from "../assets/gentile/abatidor-bandejas.webp";
import abatidorVentiladores from "../assets/gentile/abatidor-ventiladores.webp";
import freezerVertical from "../assets/gentile/freezer-vertical.webp";
import freezerVerticalDetalle from "../assets/gentile/freezer-vertical-detalle.webp";

// Catálogo del MVP.
// - Las medidas de las conservadoras salen de la tabla que mandó Lucas
//   (Contenido/b5d247f1-6988-4df5-ab73-b50d4a24fe91.jpg). Faltan los demás datos técnicos.
// - Frío directo y exhibidora siguen DE EJEMPLO (ejemplo: true) hasta que Lucas los confirme.
// - revisar: qué le falta a la ficha. Se muestra solo en la vista previa, en /revisar y en la ficha.
// - imageFit: "cover" marca fotos tomadas en el lugar. Sin ese campo, la foto es de
//   estudio y se muestra entera, con margen.

export const categories = [
  {
    slug: "conservadoras-glicol",
    name: "Conservadoras de glicol",
    origin: "Fabricación propia",
    featured: true,
    image: glicolEstudio,
    short: "Nuestro producto principal. De 6 a 16 potes, en doble fila o en línea, y a medida.",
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
    image: exhibidora, imageFit: "cover",
    short: "Vidrio recto y luz LED para que el cliente vea los sabores antes de pedir.",
    intro: "Exhibidoras fabricadas en nuestra planta, pensadas para el mostrador de la heladería.",
  },
  {
    slug: "linea-fam",
    name: "Línea FAM",
    origin: "Distribuidores oficiales FAM",
    image: islaDeFrio,
    short: "Exhibidoras verticales, freezers, islas y pozos de frío y conservadoras de FAM, con nuestro asesoramiento.",
    intro: "Somos distribuidores oficiales de FAM. Te asesoramos para elegir el equipo que complementa tu línea de conservadoras.",
  },
  {
    slug: "proximamente",
    name: "Abatidores y freezers verticales",
    origin: "Próximamente",
    comingSoon: true,
    image: abatidor, imageFit: "cover",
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

// Medidas exteriores en cm, de la tabla de Lucas (allí están en mm).
const medidasColumns = [["potes", "Potes"], ["largo", "Largo", "cm"], ["ancho", "Ancho", "cm"], ["alto", "Alto", "cm"]];
const dobleFila = {
  columns: medidasColumns,
  rows: [
    { potes: 6, largo: 106.1, ancho: 72.5, alto: 86 },
    { potes: 8, largo: 133.1, ancho: 72.5, alto: 86 },
    { potes: 10, largo: 160.1, ancho: 72.5, alto: 86 },
    { potes: 12, largo: 187.1, ancho: 72.5, alto: 86 },
    { potes: 14, largo: 214.1, ancho: 72.5, alto: 86 },
    { potes: 16, largo: 241.1, ancho: 72.5, alto: 86 },
  ],
};
const enLinea = {
  columns: medidasColumns,
  rows: [
    { potes: 6, largo: 187.1, ancho: 45, alto: 86 },
    { potes: 8, largo: 241, ancho: 45, alto: 86 },
  ],
};

export const products = [
  {
    slug: "glicol-doble-fila", category: "conservadoras-glicol", featured: true,
    revisar: "Las medidas son las de tu tabla. Falta la ficha técnica: volumen de glicol, autonomía ante un corte de luz, temperatura de trabajo, potencia y gas refrigerante.",
    name: "Conservadora de glicol doble fila", line: "Doble fila",
    short: "Los potes en dos filas: de 6 a 16 potes en un equipo de 72,5 cm de ancho.",
    image: glicolEstudio,
    gallery: [
      { src: glicolMirage, alt: "Conservadora doble fila en una heladería", fit: "cover" },
      { src: glicolEmpotrada, alt: "Conservadora doble fila empotrada en el mostrador de una heladería", fit: "cover" },
      { src: glicolCafe, alt: "Conservadora de 12 potes en un café", fit: "cover" },
      { src: glicolFabricacion, alt: "Tapas de conservadoras en fabricación", fit: "cover" },
    ],
    ...glicolBase,
    models: dobleFila,
  },
  {
    slug: "glicol-en-linea", category: "conservadoras-glicol", featured: true,
    revisar: "La única foto que tenemos es en blanco y negro: si tenés una a color, mandala. También falta la ficha técnica, igual que en la doble fila.",
    name: "Conservadora de glicol en línea", line: "En línea",
    short: "Los potes en una sola fila: 6 u 8 potes en un equipo de 45 cm de ancho.",
    image: glicolEnLinea, imageFit: "cover",
    ...glicolBase,
    models: enLinea,
  },
  {
    // Por fuera es igual a la de glicol: usa sus fotos y sus medidas hasta que Lucas confirme.
    slug: "frio-directo", category: "conservadoras-frio-directo", ejemplo: true,
    revisar: "Por ahora usa la foto y las medidas de la doble fila. Confirmá si las medidas son las mismas y, si tenés, mandá fotos propias y la ficha técnica.",
    name: "Conservadora de frío directo", line: "Frío directo",
    short: "Por fuera es igual a la de glicol y es más económica.",
    image: glicolEstudio,
    benefits: ["Misma construcción que la línea de glicol", "Más económica", "Motor incorporado"],
    customizable: glicolBase.customizable, warranty: "12 meses", delivery: "15 días",
    models: dobleFila,
  },
  {
    // Destacada en el inicio en lugar de frío directo, que repetía la foto de la doble fila.
    slug: "exhibidora-helado", category: "exhibidoras", ejemplo: true, featured: true,
    revisar: "Los datos son de ejemplo. Confirmá si es de fabricación propia, las medidas, la cantidad de bandejas, la garantía y el plazo de entrega.",
    name: "Exhibidora de helado", line: "Exhibidora",
    short: "Vidrio recto e iluminación LED para mostrar los sabores en el mostrador.",
    image: exhibidora, imageFit: "cover",
    gallery: [
      { src: exhibidoraLogo, alt: "Detalle del vidrio y el logo Gentile", fit: "cover" },
      { src: exhibidoraChungo, alt: "Exhibidora con helado en la heladería Chungo", fit: "cover" },
    ],
    benefits: ["Iluminación LED interior", "Vidrio recto en el frente y los costados"],
    warranty: "12 meses", delivery: "Consultar",
  },
  // Próximamente: llegaron fotos, faltan modelos y medidas.
  {
    slug: "abatidor", category: "proximamente",
    revisar: "Faltan los modelos, las medidas y para cuándo va a estar disponible.",
    name: "Abatidor de temperatura", line: "Abatidores",
    short: "Para bajar rápido la temperatura del helado recién hecho. Consultanos por modelos y medidas.",
    image: abatidor, imageFit: "cover",
    gallery: [
      { src: abatidorBandejas, alt: "Abatidor abierto con las bandejas cargadas", fit: "cover" },
      { src: abatidorVentiladores, alt: "Interior del abatidor con los ventiladores", fit: "cover" },
    ],
    warranty: "Consultar", delivery: "Próximamente",
  },
  {
    slug: "freezer-vertical", category: "proximamente",
    revisar: "Faltan los modelos, las medidas y para cuándo va a estar disponible.",
    name: "Freezer vertical con puertas de vidrio", line: "Freezers verticales",
    short: "Puertas de vidrio e iluminación interior para exhibir tortas y postres helados.",
    image: freezerVertical, imageFit: "cover",
    gallery: [{ src: freezerVerticalDetalle, alt: "Estantes del freezer vertical con tortas", fit: "cover" }],
    warranty: "Consultar", delivery: "Próximamente",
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
// Cantidades de potes que ofrece un producto: la de su ficha o las de su tabla de modelos.
export const potesOf = (p) => (p.specs?.potes ? [p.specs.potes] : (p.models?.rows ?? []).map((r) => r.potes).filter(Boolean));

// Fichas con datos de ejemplo o incompletos (campo `revisar`): se listan en /revisar durante la vista previa.
export const pendingProducts = products.filter((p) => p.revisar);
