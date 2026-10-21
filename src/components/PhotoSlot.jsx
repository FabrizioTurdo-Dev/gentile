import { Camera } from "lucide-react";

// Lugar reservado para una foto que todavía no llegó.
export default function PhotoSlot({ label, className = "" }) {
  return (
    <div className={`photo-slot flex items-center justify-center rounded-card border border-line text-steel ${className}`}>
      <span className="flex items-center gap-2 rounded-card bg-paper/85 px-3 py-1.5 text-xs font-semibold">
        <Camera size={14} aria-hidden="true" />
        {label}
      </span>
    </div>
  );
}
