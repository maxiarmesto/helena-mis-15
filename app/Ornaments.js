// Ornamentos grabados (moño y cintas) en el color del texto actual.
// Trazos con vector-effect non-scaling-stroke: el grosor se mide en px de
// pantalla, así el rayado queda fino pero visible desde 46 px hasta 86 px.

const LINE = { vectorEffect: "non-scaling-stroke", strokeWidth: 1.1 };
const HATCH = { vectorEffect: "non-scaling-stroke", strokeWidth: 0.6, opacity: 0.8 };

/** Un lazo (el izquierdo); el derecho es su espejo. */
function Loop() {
  return (
    <>
      <path {...LINE} d="M46.5 20.5C38 9 21 3 13.5 9.5 8 14.5 9.5 24 17 27.5 26 31.5 39 29.5 46.5 28" />
      <path {...LINE} d="M45.5 23.2C38 17.5 27 14.5 21 17 17.5 18.6 18.5 22.4 24 23.6 32 25.2 40 25 45.5 25.4" />
      <path
        {...HATCH}
        d="M23.5 24l-1.4 4.2M28.5 24.7l-1 4.6M33.5 25l-.6 4.6M38.5 25.2l-.3 4.2M43 25.4l-.1 3.2M13 13c1.6 1.2 2.6 3 3 5.4M16 10.4c1.8 1 3 2.6 3.6 4.8M19.5 8.6c1.8.8 3 2 3.8 3.6M44.5 19.4c-2-1.6-4.2-2.4-6.6-2.6"
      />
    </>
  );
}

/** Moño grabado en un lienzo de 100×60: lazos, nudo envuelto y tiras con corte en V. */
function BowArt() {
  return (
    <>
      {/* lazos */}
      <Loop />
      <g transform="translate(100 0) scale(-1 1)">
        <Loop />
      </g>
      {/* nudo */}
      <path
        {...LINE}
        fill="currentColor"
        fillOpacity="0.15"
        d="M46.5 19.5C48.5 18.6 51.5 18.6 53.5 19.5 54.7 23 54.7 26.5 53.5 30 51.5 30.9 48.5 30.9 46.5 30 45.3 26.5 45.3 23 46.5 19.5Z"
      />
      <path {...HATCH} d="M48.6 19.4C48 23 48 26.5 48.6 30.4M51.4 19.4C52 23 52 26.5 51.4 30.4" />
      {/* tiras */}
      <path
        {...LINE}
        d="M46.6 30.4C45 36 42 40 38 44 34 48 30.6 51.6 26.6 57.4L31.4 55.4 33.4 58.8C36 53.6 38.8 50 42.2 46.4 45.6 42.8 48.6 37.4 49.8 31M53.4 30.4C55.2 36.4 58.4 40.4 62.4 44.2 66.4 48 69.8 51.2 74 56.6L69.2 54.8 67.4 58.4C64.6 53.4 61.6 49.8 58.2 46.4 54.6 42.8 51.6 37.4 50.2 31"
      />
      <path
        {...HATCH}
        d="M44.6 36.4l2 1M41.4 40.6l2.2 1.2M37.8 44.4l2.2 1.4M34.4 48l2.2 1.4M31.4 51.6l2 1.4M55.6 36.8l-2 1M58.8 40.9l-2.2 1.2M62.4 44.5l-2.2 1.4M65.8 47.9l-2.2 1.4M68.8 51.4l-2 1.4"
      />
    </>
  );
}

export function Bow({ className = "bow" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 60"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <BowArt />
    </svg>
  );
}

/** Cinta ondulada con un moño al centro, para enmarcar bloques de texto. */
export function Ribbon({ className = "ribbon", flip = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 70"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={flip ? { transform: "scaleY(-1)" } : undefined}
    >
      {/* cinta izquierda */}
      <path d="M140 30 C118 18, 100 46, 80 34 C60 22, 52 52, 30 44 C16 39, 10 26, 18 20 C26 14, 34 24, 26 30" />
      <path d="M138 34 C118 26, 102 52, 80 40 C62 30, 54 58, 30 50" opacity="0.6" />
      {/* cinta derecha */}
      <path d="M180 30 C202 18, 220 46, 240 34 C260 22, 268 52, 290 44 C304 39, 310 26, 302 20 C294 14, 286 24, 294 30" />
      <path d="M182 34 C202 26, 218 52, 240 40 C258 30, 266 58, 290 50" opacity="0.6" />
      {/* moño: el mismo grabado, reducido y centrado sobre el nudo de la cinta */}
      <g transform="translate(130 16) scale(0.6)">
        <BowArt />
      </g>
    </svg>
  );
}
