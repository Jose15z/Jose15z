"use client";

import { useLang } from "@/lib/i18n";
import { useReducedMotionSafe } from "@/lib/useReducedMotionSafe";

const AMBER = "#F5B83D";

/**
 * A level schematic annotated with the real C# scripts from the repository.
 * It is a diagram of the systems, deliberately not presented as gameplay footage.
 */
export function RescueBlueprint() {
  const { t } = useLang();
  const reduce = useReducedMotionSafe();
  const label = { fontFamily: "var(--font-geist-pixel), var(--font-geist-mono)", fontSize: 11, letterSpacing: "0.04em" };

  return (
    <figure className="relative overflow-hidden rounded-2xl border border-[#F5B83D]/20 bg-[#0f0d08] shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
      <div
        aria-hidden
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,184,61,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(245,184,61,0.07) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <svg viewBox="0 0 800 470" className="relative block h-auto w-full" role="img" aria-label={t({ en: "Schematic of a 2D platformer level annotated with the C# scripts that drive each system", es: "Esquema de un nivel de plataformas 2D anotado con los scripts de C# que controlan cada sistema" })}>
        {/* HUD */}
        <g style={label} fill={AMBER}>
          <rect x="24" y="22" width="132" height="30" fill="none" stroke={AMBER} strokeOpacity="0.5" />
          <text x="36" y="42">CARDS × 0</text>
          <text x="166" y="42" fill="#c9b48a" fontSize="9">← ContadorCartas.cs</text>
          <text x="776" y="42" textAnchor="end" fill="#c9b48a" fontSize="9">MainMenu.cs → LoadSceneAsync</text>
        </g>

        {/* Camera bounds */}
        <rect x="40" y="76" width="720" height="350" fill="none" stroke={AMBER} strokeOpacity="0.35" strokeDasharray="6 6" />
        <text x="752" y="96" textAnchor="end" style={label} fill="#c9b48a" fontSize="9">CameraController.cs · clamped bounds</text>

        {/* Platforms (pixel blocks) */}
        {[
          { x: 40, y: 390, w: 220 },
          { x: 300, y: 330, w: 170 },
          { x: 520, y: 270, w: 120 },
          { x: 660, y: 390, w: 100 },
        ].map((p, i) => (
          <g key={i}>
            <rect x={p.x} y={p.y} width={p.w} height="14" fill={AMBER} fillOpacity="0.16" stroke={AMBER} strokeOpacity="0.7" />
            {Array.from({ length: Math.floor(p.w / 14) }).map((_, k) => (
              <rect key={k} x={p.x + k * 14 + 2} y={p.y + 3} width="10" height="8" fill={AMBER} fillOpacity="0.22" />
            ))}
          </g>
        ))}

        {/* Hazard + respawn */}
        <g>
          {[270, 282].map((x) => (
            <path key={x} d={`M${x} 426 l6 -14 l6 14 z`} fill="#ff7a7a" fillOpacity="0.75" />
          ))}
          <text x="276" y="450" textAnchor="middle" style={label} fill="#ff9a9a" fontSize="9">GameController.cs · respawn</text>
        </g>

        {/* Jump arc + player */}
        <path id="jump" d="M96 374 C 160 250, 260 250, 330 314 C 380 230, 470 200, 548 254" fill="none" stroke={AMBER} strokeOpacity="0.55" strokeDasharray="3 6" />
        <g>
          <rect x="84" y="358" width="24" height="24" fill={AMBER} />
          <rect x="100" y="364" width="4" height="4" fill="#0f0d08" />
          {!reduce && (
            <rect width="10" height="10" x="-5" y="-5" fill={AMBER} opacity="0.9">
              <animateMotion dur="3.6s" repeatCount="indefinite" rotate="0">
                <mpath href="#jump" />
              </animateMotion>
            </rect>
          )}
        </g>
        <text x="70" y="346" style={label} fill={AMBER}>MovimientoJose.cs</text>
        <text x="70" y="332" style={label} fill="#c9b48a" fontSize="9">SmoothDamp · OverlapBox ground check</text>

        {/* Enemy patrol */}
        <g>
          <line x1="316" y1="316" x2="452" y2="316" stroke="#ff7a7a" strokeOpacity="0.6" strokeDasharray="4 4" />
          <circle cx="316" cy="316" r="4" fill="none" stroke="#ff7a7a" />
          <circle cx="452" cy="316" r="4" fill="none" stroke="#ff7a7a" />
          <rect x="380" y="298" width="20" height="20" fill="#ff7a7a" fillOpacity="0.85">
            {!reduce && <animate attributeName="x" values="320;428;320" dur="4s" repeatCount="indefinite" />}
          </rect>
          <text x="384" y="364" textAnchor="middle" style={label} fill="#ff9a9a">MovimientoEnemigo.cs</text>
          <text x="384" y="378" textAnchor="middle" style={label} fill="#c9b48a" fontSize="9">waypoint patrol</text>
        </g>

        {/* Card collectible */}
        <g>
          <rect x="570" y="214" width="18" height="24" rx="2" fill="none" stroke={AMBER} strokeWidth="2">
            {!reduce && <animateTransform attributeName="transform" type="translate" values="0 0;0 -6;0 0" dur="2.4s" repeatCount="indefinite" />}
          </rect>
          <text x="579" y="200" textAnchor="middle" style={label} fill={AMBER}>controladorCarta.cs</text>
        </g>

        {/* Finish */}
        <g>
          <line x1="720" y1="390" x2="720" y2="326" stroke={AMBER} strokeWidth="2" />
          <path d="M720 326 h26 l-8 9 l8 9 h-26 z" fill={AMBER} />
          <text x="740" y="312" textAnchor="end" style={label} fill={AMBER}>FinishPoint.cs</text>
          <text x="740" y="298" textAnchor="end" style={label} fill="#c9b48a" fontSize="9">→ next scene</text>
        </g>
      </svg>
      <figcaption className="relative flex items-center justify-between border-t border-[#F5B83D]/15 px-5 py-3 font-mono text-[10px] uppercase tracking-[0.14em] text-[#c9b48a]">
        <span>{t({ en: "Systems schematic · drawn from the C# source", es: "Esquema de sistemas · dibujado a partir del código C#" })}</span>
        <span className="hidden sm:inline">Unity · C#</span>
      </figcaption>
    </figure>
  );
}
