// Datos de la empresa, tomados del formulario que completó Lucas (02/10/2026).
import proyectoChungo from "../assets/gentile/proyecto-chungo.webp";
import proyectoMirage from "../assets/gentile/proyecto-mirage.webp";
import proyectoDelTurista from "../assets/gentile/proyecto-del-turista.webp";
import proyectoShelattino from "../assets/gentile/proyecto-shelattino.webp";
import logoFreddo from "../assets/clientes/freddo.webp";
import logoPersicco from "../assets/clientes/persicco.webp";
import logoDaniel from "../assets/clientes/helados-daniel.webp";
import logoRapanui from "../assets/clientes/rapanui.webp";
import logoDelTurista from "../assets/clientes/del-turista.webp";
import logoLaVeneciana from "../assets/clientes/la-veneciana.webp";
import logoBears from "../assets/clientes/bears.webp";
import logoJauja from "../assets/clientes/jauja.webp";
import logoChungo from "../assets/clientes/chungo.webp";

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

// Formulario de contacto. El sitio no tiene servidor: las consultas se mandan a un servicio
// de formularios que las reenvía por email. Pegá acá la dirección que te da el servicio, por
// ejemplo https://formspree.io/f/XXXXXXXX (Formspree) o https://formsubmit.co/ajax/<email>
// (FormSubmit). Mientras esté vacía, el formulario abre WhatsApp con la consulta escrita.
export const formEndpoint = "";

export const contactReasons = [
  "Quiero comprar un equipo",
  "Asesoramiento para armar una fábrica de helado",
  "Service o garantía",
  "Otra consulta",
];

// Mapa de la fábrica: se busca por la dirección, sin clave de API.
const mapsQuery = encodeURIComponent(`${site.address}, Argentina`);
export const mapEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
export const mapDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;

export function whatsappUrl(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

// Crédito del pie, igual que en los otros sitios de Fabrizio: abre su WhatsApp con un mensaje escrito.
const devPhone = "5491154922800";
export const devWhatsappUrl = (message) => `https://wa.me/${devPhone}?text=${encodeURIComponent(message)}`;
export const devCredit = {
  name: "Fabrizio Turdó",
  url: devWhatsappUrl("¡Hola, Fabrizio! Vi la web de Gentile y quiero una para mi negocio."),
};

// Vista previa para que Lucas revise el sitio. Con true se ven el aviso de arriba, la página
// /revisar y la nota "Para revisar" en cada ficha incompleta. Al lanzar el sitio, poner false.
export const preview = true;

export const stats = [
  { value: "50", unit: "años", label: "fabricando equipos de frío para heladerías" },
  { value: "+150", unit: "equipos", label: "entregados en 2026" },
  { value: "24", unit: "provincias", label: "con clientes en todo el país" },
  { value: "3", unit: "continentes", label: "exportamos a Sudamérica, México, Estados Unidos, España, Italia y Qatar" },
];

// Logos bajados de la web de cada marca el 02/12/2026 y pasados a un solo color (el de
// la tinta del sitio), para que la franja se vea pareja. w y h son las medidas del archivo.
export const clients = [
  { name: "Freddo", logo: logoFreddo, w: 547, h: 122 },
  { name: "Persicco", logo: logoPersicco, w: 205, h: 42 },
  { name: "Helados Daniel", logo: logoDaniel, w: 207, h: 97 },
  { name: "Rapa Nui", logo: logoRapanui, w: 482, h: 160 },
  { name: "Del Turista", logo: logoDelTurista, w: 1094, h: 120, scale: 0.85 },
  { name: "La Veneciana", logo: logoLaVeneciana, w: 328, h: 159 },
  { name: "Bears", logo: logoBears, w: 465, h: 66 },
  { name: "Jauja", logo: logoJauja, w: 412, h: 160 },
  { name: "Chungo", logo: logoChungo, w: 150, h: 26, scale: 0.9 },
  // Clientes que nombró Lucas pero que no tienen logo: no tienen web y no los encontramos
  // en internet. Quedan acá por si los quiere mostrar. Sin logo, el inicio pone el nombre
  // escrito, como antes: alcanza con sacarles el comentario. Si llega el logo, se agrega
  // igual que los de arriba.
  // { name: "Latto" },
  // { name: "Al Pino" },
  // { name: "Frahel" },
];

// Selección de los 15 beneficios que listó Lucas en B4, resumidos en cuatro que no se repiten.
export const benefits = [
  { title: "Frío parejo en cada pote", text: "El glicol rodea cada pote, así que el primero y el último de la línea están a la misma temperatura." },
  { title: "Aguanta las horas pico", text: "El glicol guarda frío y amortigua el cambio cuando el local se llena y la tapa no para de abrirse." },
  { title: "Menos cristales de hielo", text: "Como el helado no se ablanda y se vuelve a congelar, conserva la textura y la cremosidad del día que lo hiciste." },
  { title: "Si se corta la luz, sigue enfriando", text: "El glicol mantiene el frío durante horas aunque no haya electricidad." },
];

// Locales con fotos en la carpeta Contenido. Falta que Lucas confirme el barrio, el año y
// los equipos de cada uno. Bears, Helados Daniel y Rapa Nui (formulario) no tienen fotos:
// Bears, Ramos Mejía, 2025, 3 conservadoras de glicol; Helados Daniel, Monte Grande, 2026,
// 4 conservadoras de glicol; Rapa Nui, Palermo, 2025, 2 conservadoras de glicol.
export const projects = [
  { client: "Chungo", image: proyectoChungo, equipment: "Conservadoras en línea, empotradas en el mostrador" },
  { client: "Mirage", image: proyectoMirage, equipment: "Conservadora doble fila y potes empotrados en el mostrador" },
  { client: "Del Turista", image: proyectoDelTurista, equipment: "Conservadoras empotradas en el mostrador" },
  { client: "Shelattino", image: proyectoShelattino, equipment: "Un mostrador completo de conservadoras" },
];

export const conditions = [
  { title: "Garantía de 1 año", text: "Y si hay un problema de fabricación, de motor o de termostato, nos hacemos cargo aunque haya vencido." },
  { title: "Entrega en 15 días", text: "Fabricamos a pedido en nuestra planta de Lomas del Mirador." },
  { title: "Envíos a todo el país", text: "El flete hasta el transporte que elijas está incluido. En el AMBA te dejamos el equipo instalado." },
  { title: "Equipos a medida", text: "Cantidad de potes, medidas especiales y ploteo con la marca de tu heladería." },
];

// Garantía, entrega y envíos ya están en las condiciones: acá van otras dudas.
export const faqs = [
  { q: "¿Las conservadoras necesitan instalación?", a: "No. Tienen el motor incorporado: las enchufás y funcionan. En el AMBA te las dejamos instaladas en el local." },
  { q: "¿Qué diferencia hay entre glicol y frío directo?", a: "Por fuera son iguales. En la de glicol, cada pote está rodeado por un baño que guarda frío y mantiene la temperatura pareja aunque abras la tapa o se corte la luz. La de frío directo enfría por contacto y es más económica." },
  { q: "¿Qué pasa si se corta la luz?", a: "En las conservadoras de glicol, el glicol sigue enfriando durante horas sin electricidad." },
  { q: "¿Le pueden poner la marca de mi heladería?", a: "Sí, hacemos el ploteo con tu marca. También fabricamos con la cantidad de potes y las medidas que necesites." },
  { q: "¿Puedo ver los equipos antes de comprar?", a: `Sí, podés venir a la fábrica, en ${site.address}. Atendemos de ${site.hours.charAt(0).toLowerCase() + site.hours.slice(1)}.` },
  { q: "¿Dónde veo las medidas de cada modelo?", a: "En la ficha de cada producto. Si necesitás el plano con medidas, pedilo por WhatsApp y te lo mandamos." },
];
