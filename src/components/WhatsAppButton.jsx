import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "../data/site.js";

export default function WhatsAppButton({ message = "Hola, quiero hacer una consulta.", children = "Consultar por WhatsApp", className = "" }) {
  return (
    <a
      href={whatsappUrl(message)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-card bg-whatsapp px-5 py-3 font-semibold text-paper transition hover:brightness-110 active:translate-y-px ${className}`}
    >
      <MessageCircle size={18} aria-hidden="true" />
      {children}
    </a>
  );
}
