import { useState } from "react";

// Lámina de una conservadora de glicol en corte. Cada parte tiene un número: al tocarlo
// (o el texto de abajo) se ilumina esa parte y las demás se apagan. Es un esquema general
// del equipo, no un plano de fabricación.
const parts = [
  { id: "tapa", title: "Tapa de acero", text: "Abrís la tapa y el frío no se va, porque no está en el aire: está guardado en el glicol.", at: [334, 50] },
  { id: "pote", title: "Pote de helado", text: "Cada pote va en su propia boca de acero, con glicol alrededor y por debajo.", at: [140, 200] },
  { id: "glicol", title: "Glicol", text: "Un anticongelante que acumula frío y lo reparte parejo. Si se corta la luz, sigue enfriando durante horas.", at: [443, 200] },
  { id: "serpentin", title: "Serpentín", text: "Un caño por donde pasa el gas del equipo de frío. Enfría el glicol, no el aire.", at: [200, 248] },
  { id: "aislacion", title: "Paredes aisladas", text: "No dejan entrar el calor del local.", at: [48, 160] },
  { id: "motor", title: "Motor incorporado", text: "Va abajo, dentro del mismo equipo: lo enchufás y funciona.", at: [116, 341] },
];

const bocas = [
  { cx: 140, sabor: "var(--color-helado-ddl)" },
  { cx: 260, sabor: "var(--color-helado-frutilla)" },
  { cx: 380, sabor: "var(--color-helado-choco)" },
];

// Corte de la tapa: aro, cúpula y perilla, como las de las fotos.
function Tapa({ cx }) {
  return (
    <g>
      <rect x={cx - 46} y="109" width="92" height="7" rx="2" fill="url(#lam-inox)" stroke="var(--color-inox-dark)" />
      <path d={`M${cx - 38} 109 C${cx - 30} 92 ${cx + 30} 92 ${cx + 38} 109 Z`} fill="url(#lam-inox)" stroke="var(--color-inox-dark)" />
      <rect x={cx - 4} y="86" width="8" height="10" fill="var(--color-inox)" stroke="var(--color-inox-dark)" />
      <circle cx={cx} cy="84" r="6" fill="url(#lam-inox)" stroke="var(--color-inox-dark)" />
    </g>
  );
}

function Pote({ cx, sabor }) {
  return (
    <g>
      {/* boca de acero donde entra el pote */}
      <rect x={cx - 40} y="118" width="80" height="148" rx="3" fill="url(#lam-inox)" stroke="var(--color-inox-dark)" strokeWidth="1.5" />
      <path d={`M${cx - 35} 124 L${cx + 35} 124 L${cx + 31} 260 L${cx - 31} 260 Z`} fill="var(--color-frost)" stroke="var(--color-inox-dark)" />
      <path d={`M${cx - 32} 146 Q${cx - 16} 134 ${cx} 143 T${cx + 32} 141 L${cx + 28} 256 L${cx - 28} 256 Z`} fill={sabor} />
      <path d={`M${cx - 20} 162 q8 -5 16 0 M${cx + 2} 190 q8 -5 16 0 M${cx - 16} 220 q8 -5 16 0`} fill="none" stroke="var(--color-paper)" strokeOpacity=".35" strokeWidth="2" strokeLinecap="round" />
    </g>
  );
}

export default function GlicolLamina() {
  const [pinned, setPinned] = useState(null);
  const [hover, setHover] = useState(null);
  const active = hover ?? pinned;
  const toggle = (id) => setPinned((p) => (p === id ? null : id));
  // Con una parte elegida, el resto queda apagado.
  const dim = (id) => ({ opacity: active && active !== id ? 0.18 : 1, transition: "opacity .3s" });
  const shell = { opacity: active ? 0.45 : 1, transition: "opacity .3s" };

  return (
    <figure className="rounded-card bg-brand-dark p-6 text-paper sm:p-8">
      <figcaption className="space-y-2">
        <p className="eyebrow !text-gold">Por dentro</p>
        <h3 className="text-3xl font-bold leading-tight">Un baño María, pero al revés</h3>
        <p className="text-frost/80">Así es una conservadora de glicol por dentro. Tocá un número para ver qué hace cada parte.</p>
      </figcaption>

      <svg viewBox="0 0 520 404" className="mt-6 w-full" role="img" aria-labelledby="lam-title lam-desc">
        <title id="lam-title">Corte de una conservadora de glicol</title>
        <desc id="lam-desc">Tres potes de helado, cada uno en su boca de acero, rodeados por el baño de glicol. Un serpentín enfría el glicol, las paredes están aisladas y el motor va abajo. Una de las tapas está abierta.</desc>
        <defs>
          <linearGradient id="lam-inox" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--color-paper)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-inox-dark)" }} />
          </linearGradient>
          <linearGradient id="lam-glicol" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" style={{ stopColor: "var(--color-cold-soft)" }} />
            <stop offset="1" style={{ stopColor: "var(--color-cold)" }} />
          </linearGradient>
          <pattern id="lam-espuma" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="var(--color-gold)" fillOpacity=".28" />
            <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-gold)" strokeOpacity=".7" strokeWidth="1.2" />
          </pattern>
        </defs>

        {/* sombra en el piso y patas */}
        <ellipse cx="260" cy="392" rx="228" ry="7" fill="var(--color-ink)" fillOpacity=".5" />
        <g style={shell}>
          <rect x="56" y="372" width="18" height="16" rx="2" fill="var(--color-inox-dark)" />
          <rect x="446" y="372" width="18" height="16" rx="2" fill="var(--color-inox-dark)" />
          {/* gabinete de abajo, con la rejilla */}
          <rect x="40" y="298" width="440" height="76" rx="4" fill="var(--color-ink)" stroke="var(--color-inox)" strokeWidth="2" />
          {Array.from({ length: 18 }, (_, i) => (
            <line key={i} x1={302 + i * 9} y1="314" x2={302 + i * 9} y2="358" stroke="var(--color-inox)" strokeOpacity=".45" strokeWidth="3" strokeLinecap="round" />
          ))}
        </g>

        {/* motor: compresor, ventilador y el cable para enchufar */}
        <g style={dim("motor")}>
          <rect x="80" y="318" width="72" height="46" rx="20" fill="#0d0907" stroke="var(--color-inox-dark)" strokeWidth="2" />
          <path d="M92 330 q24 -8 48 0" fill="none" stroke="var(--color-inox)" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" />
          <g className="origin-center [transform-box:fill-box] motion-safe:animate-[spin_3s_linear_infinite]">
            <circle cx="222" cy="337" r="21" fill="none" stroke="var(--color-inox-dark)" strokeWidth="2" />
            {[0, 120, 240].map((r) => (
              <ellipse key={r} cx="222" cy="326" rx="5" ry="10" fill="var(--color-inox)" fillOpacity=".75" transform={`rotate(${r} 222 337)`} />
            ))}
            <circle cx="222" cy="337" r="3.5" fill="var(--color-inox)" />
          </g>
          <path d="M480 350 C500 350 506 366 500 384" fill="none" stroke="var(--color-inox-dark)" strokeWidth="3" strokeLinecap="round" />
          <rect x="492" y="383" width="16" height="12" rx="2" fill="var(--color-inox)" />
          <path d="M496 395 v5 M504 395 v5" stroke="var(--color-inox)" strokeWidth="2" />
        </g>

        {/* paredes aisladas */}
        <g style={dim("aislacion")}>
          <rect x="40" y="126" width="440" height="172" fill="url(#lam-espuma)" stroke="var(--color-inox)" strokeWidth="2" />
        </g>

        {/* baño de glicol, con el líquido que se mueve */}
        <g style={dim("glicol")}>
          <rect x="56" y="126" width="408" height="158" fill="url(#lam-glicol)" />
          {[154, 186, 218, 250].map((y) => (
            <path
              key={y}
              d={`M60 ${y} q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0`}
              fill="none" stroke="var(--color-paper)" strokeOpacity=".55" strokeWidth="1.5" strokeDasharray="10 6"
              className="motion-safe:animate-fluir"
            />
          ))}
        </g>

        {/* serpentín: el caño en corte, abajo y entre las bocas, y la conexión al motor */}
        <g style={dim("serpentin")}>
          <path d="M116 318 V278" stroke="var(--color-gold)" strokeWidth="3" />
          {Array.from({ length: 17 }, (_, i) => (
            <circle key={`b${i}`} cx={76 + i * 23} cy="276" r="5.5" fill="var(--color-gold)" stroke="var(--color-brand)" strokeWidth="1.5" />
          ))}
          {[72, 200, 320].flatMap((x) =>
            [150, 172, 194, 216, 238].map((y) => (
              <circle key={`${x}-${y}`} cx={x} cy={y} r="5.5" fill="var(--color-gold)" stroke="var(--color-brand)" strokeWidth="1.5" />
            )),
          )}
        </g>

        {/* bocas con sus potes */}
        <g style={dim("pote")}>
          {bocas.map((b) => <Pote key={b.cx} {...b} />)}
        </g>

        {/* mesada de acero, cortada en cada boca */}
        <g style={shell}>
          {[[32, 100], [180, 220], [300, 340], [420, 488]].map(([a, z]) => (
            <rect key={a} x={a} y="114" width={z - a} height="12" fill="url(#lam-inox)" stroke="var(--color-inox-dark)" />
          ))}
        </g>

        {/* tapas: la del medio está levantada */}
        <g style={dim("tapa")}>
          <Tapa cx={140} />
          <Tapa cx={380} />
          <g transform="translate(16 -60) rotate(-14 260 112)">
            <Tapa cx={260} />
          </g>
          {/* flecha: la tapa se levanta */}
          <path d="M232 104 V70 M225 78 l7 -8 7 8" fill="none" stroke="var(--color-gold)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* números */}
        {parts.map((p, i) => {
          const on = active === p.id;
          return (
            <g key={p.id} onClick={() => toggle(p.id)} className="cursor-pointer" aria-hidden="true">
              <circle cx={p.at[0]} cy={p.at[1]} r="16" fill={on ? "var(--color-paper)" : "var(--color-gold)"} stroke="var(--color-brand-dark)" strokeWidth="3" style={{ transition: "fill .3s" }} />
              <text x={p.at[0]} y={p.at[1] + 5.5} textAnchor="middle" fontSize="16" fontWeight="700" fill="var(--color-ink)">{i + 1}</text>
            </g>
          );
        })}
      </svg>

      <ol className="mt-6 grid gap-1 sm:grid-cols-2">
        {parts.map((p, i) => (
          <li key={p.id}>
            <button
              type="button"
              aria-pressed={pinned === p.id}
              onClick={() => toggle(p.id)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setHover(p.id)}
              onPointerLeave={() => setHover(null)}
              className={`flex w-full gap-3 rounded-card p-3 text-left transition ${active === p.id ? "bg-paper/10" : "hover:bg-paper/5"}`}
            >
              <span className={`grid size-7 shrink-0 place-items-center rounded-full text-sm font-bold text-ink transition ${active === p.id ? "bg-paper" : "bg-gold"}`}>{i + 1}</span>
              <span className="space-y-0.5">
                <span className="block font-semibold text-paper">{p.title}</span>
                <span className="block text-sm text-frost/75">{p.text}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </figure>
  );
}
