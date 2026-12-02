import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { site, formEndpoint, contactReasons, whatsappUrl } from "../data/site.js";
import { categories } from "../data/catalog.js";

const inputClass =
  "w-full rounded-card border border-line bg-paper px-4 py-3 text-base outline-none transition placeholder:text-steel/60 focus:border-brand";

function Field({ label, optional = false, className = "", children }) {
  return (
    <label className={`grid content-start gap-1.5 ${className}`}>
      <span className="text-sm font-semibold">
        {label} {optional && <span className="font-normal text-steel">(opcional)</span>}
      </span>
      {children}
    </label>
  );
}

// Texto de la consulta para mandarla por WhatsApp.
function whatsappMessage(d) {
  return [
    `Hola, soy ${d.nombre}${d.empresa ? `, de ${d.empresa}` : ""}.`,
    `${d.motivo}.`,
    d.equipo && `Me interesa: ${d.equipo}.`,
    d.mensaje,
    `Teléfono: ${d.telefono}.`,
    d.email && `Email: ${d.email}.`,
    d.localidad && `Localidad: ${d.localidad}.`,
  ].filter(Boolean).join("\n");
}

export default function ContactForm() {
  // idle | sending | sent | whatsapp | error
  const [status, setStatus] = useState("idle");
  const [sent, setSent] = useState(null);

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));
    // Campo trampa: solo lo completan los robots. Se descarta sin avisar.
    if (d._gotcha) { setStatus("sent"); return; }
    delete d._gotcha;
    setSent(d);

    if (!formEndpoint) {
      window.open(whatsappUrl(whatsappMessage(d)), "_blank", "noopener");
      setStatus("whatsapp");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...d,
          _subject: `Consulta web: ${d.motivo} (${d.nombre})`,
          ...(d.email && { _replyto: d.email }),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="space-y-4 rounded-card border border-line bg-paper p-6 sm:p-8" role="status">
        <CheckCircle2 size={32} className="text-whatsapp" aria-hidden="true" />
        <h3 className="text-3xl font-bold">¡Gracias{sent?.nombre ? `, ${sent.nombre.split(" ")[0]}` : ""}!</h3>
        <p className="text-steel">Recibimos tu consulta. Te respondemos de {site.hours.charAt(0).toLowerCase() + site.hours.slice(1)}.</p>
        <button type="button" onClick={() => setStatus("idle")} className="font-bold text-brand hover:underline">
          Enviar otra consulta
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5 rounded-card border border-line bg-paper p-6 sm:p-8">
      <Field label="¿En qué te podemos ayudar?">
        <select name="motivo" required className={inputClass} defaultValue={contactReasons[0]}>
          {contactReasons.map((r) => <option key={r}>{r}</option>)}
        </select>
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Nombre y apellido">
          <input name="nombre" required autoComplete="name" className={inputClass} />
        </Field>
        <Field label="Heladería o empresa" optional>
          <input name="empresa" autoComplete="organization" className={inputClass} />
        </Field>
        <Field label="Teléfono o WhatsApp">
          <input name="telefono" type="tel" required minLength={8} autoComplete="tel" inputMode="tel" placeholder="11 1234-5678" className={inputClass} />
        </Field>
        <Field label="Email" optional>
          <input name="email" type="email" autoComplete="email" className={inputClass} />
        </Field>
        <Field label="Localidad y provincia" optional>
          <input name="localidad" autoComplete="address-level2" placeholder="Ej.: Rosario, Santa Fe" className={inputClass} />
        </Field>
        <Field label="Equipo que te interesa" optional>
          <select name="equipo" className={inputClass} defaultValue="">
            <option value="">Todavía no sé</option>
            {categories.map((c) => <option key={c.slug}>{c.name}</option>)}
          </select>
        </Field>
      </div>

      <Field label="Mensaje">
        <textarea
          name="mensaje" required rows={4}
          placeholder="Ej.: una conservadora de 10 potes para un local nuevo, para marzo."
          className={`${inputClass} resize-y`}
        />
      </Field>

      {/* Campo trampa para robots: oculto para las personas */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>No completar <input name="_gotcha" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div aria-live="polite">
        {status === "whatsapp" && (
          <p className="flex gap-2 rounded-card bg-frost p-3 text-sm">
            <MessageCircle size={18} className="mt-0.5 shrink-0 text-whatsapp" aria-hidden="true" />
            <span>
              Abrimos WhatsApp con tu consulta escrita: solo falta enviarla.{" "}
              <a href={whatsappUrl(whatsappMessage(sent))} target="_blank" rel="noreferrer" className="font-bold text-brand underline">
                Si no se abrió, tocá acá
              </a>.
            </span>
          </p>
        )}
        {status === "error" && (
          <p className="flex gap-2 rounded-card border border-line bg-frost p-3 text-sm" role="alert">
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
            <span>
              No pudimos enviar la consulta. Probá de nuevo o{" "}
              <a href={whatsappUrl(whatsappMessage(sent))} target="_blank" rel="noreferrer" className="font-bold text-brand underline">
                mandala por WhatsApp
              </a>.
            </span>
          </p>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-card bg-ink px-6 py-3 font-semibold text-paper transition hover:bg-brand-dark active:translate-y-px disabled:opacity-60"
        >
          <Send size={18} aria-hidden="true" />
          {status === "sending" ? "Enviando…" : "Enviar consulta"}
        </button>
        {!formEndpoint && <p className="text-sm text-steel">Al enviar se abre WhatsApp con tu consulta escrita.</p>}
      </div>
    </form>
  );
}
