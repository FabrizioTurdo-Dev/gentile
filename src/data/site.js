// Datos de la empresa, tomados del formulario que completó Lucas (02/10/2026).

export const site = {
  brand: "Gentile",
  tagline: "Conservadoras de glicol para helado",
  legalName: "Tecnotermica S.R.L.",
  cuit: "33-70780952-9",
  years: 50,
  address: "Cabrera 441, Lomas del Mirador, Buenos Aires",
  hours: "Lunes a viernes de 9 a 16 h",
  email: "tec.tecnotermica@gmail.com",
  whatsapp: "5491130321531",
  whatsappLabel: "11 3032-1531",
};

export function whatsappUrl(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const stats = [
  { value: "50", unit: "años", label: "fabricando equipos de frío para heladerías" },
  { value: "+150", unit: "equipos", label: "entregados en 2026" },
  { value: "24", unit: "provincias", label: "con clientes en todo el país" },
  { value: "3", unit: "continentes", label: "exportamos a Sudamérica, México, Estados Unidos, España, Italia y Qatar" },
];

export const clients = [
  "Freddo", "Persicco", "Helados Daniel", "Rapa Nui", "Del Turista", "La Veneciana",
  "Latto", "Bears", "Jauja", "Al Pino", "Frahel", "Chungo",
];

// Selección de los 15 beneficios que listó Lucas en B4.
export const benefits = [
  { title: "Temperatura estable en cada balde", text: "El glicol rodea cada pote y mantiene la misma temperatura en todo el balde, no solo en algunos puntos." },
  { title: "Sin golpes térmicos", text: "La masa de glicol acumula frío y amortigua los cambios cuando abrís la tapa o el local se llena." },
  { title: "Menos cristales de hielo", text: "Al no haber ablandamientos y recongelamientos, el helado conserva la textura y la cremosidad del día que lo hiciste." },
  { title: "Autonomía ante cortes de luz", text: "El glicol sigue enfriando durante horas aunque se corte la electricidad." },
  { title: "Todos los sabores iguales", text: "Cada balde recibe las mismas condiciones, del primero al último de la línea." },
  { title: "El mismo helado toda la jornada", text: "Tu cliente recibe la misma consistencia en el primer servicio y en el último." },
];

export const projects = [
  { client: "Bears", place: "Ramos Mejía", year: 2025, equipment: "3 conservadoras de glicol" },
  { client: "Helados Daniel", place: "Monte Grande", year: 2026, equipment: "4 conservadoras de glicol" },
  { client: "Rapa Nui", place: "Palermo", year: 2025, equipment: "2 conservadoras de glicol" },
];

export const conditions = [
  { title: "Garantía de 1 año", text: "Y si hay un problema de fabricación, de motor o de termostato, nos hacemos cargo aunque haya vencido." },
  { title: "Entrega en 15 días", text: "Fabricamos a pedido en nuestra planta de Lomas del Mirador." },
  { title: "Envíos a todo el país", text: "El flete hasta el transporte que elijas está incluido. En el AMBA te dejamos el equipo instalado." },
  { title: "Equipos a medida", text: "Cantidad de potes, medidas especiales y ploteo con la marca de tu heladería." },
];

export const faqs = [
  { q: "¿Cuánto tarda la entrega?", a: "El plazo habitual es de 15 días desde la confirmación del pedido." },
  { q: "¿Qué garantía tienen los equipos?", a: "Un año. Los desperfectos de fabricación, motor o termostato los cubrimos siempre, aunque la garantía haya vencido." },
  { q: "¿Hacen envíos al interior?", a: "Sí, a todo el país. El flete hasta el transporte que elijas está incluido, y también el flete dentro del AMBA." },
  { q: "¿Dónde veo las medidas de cada modelo?", a: "En la ficha de cada producto. Si necesitás el plano con medidas, pedilo por WhatsApp y te lo mandamos." },
];
