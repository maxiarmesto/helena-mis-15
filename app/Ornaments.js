// Ornamentos de línea fina (moño y cintas) en el color del texto actual.

export function Bow({ className = "bow" }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 60"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {/* lazos */}
      <path d="M50 24 C41 9, 19 4, 15 16 C11 28, 35 32, 50 24 Z" />
      <path d="M50 24 C59 9, 81 4, 85 16 C89 28, 65 32, 50 24 Z" />
      <path d="M47 22 C39 15, 26 13, 21 17" opacity="0.7" />
      <path d="M53 22 C61 15, 74 13, 79 17" opacity="0.7" />
      {/* nudo */}
      <ellipse cx="50" cy="24.5" rx="4.2" ry="5" fill="currentColor" fillOpacity="0.12" />
      {/* tiras */}
      <path d="M47.5 29 C45 38, 39 46, 30 55 L34 56.5 C41 49, 46 40, 49 30" />
      <path d="M52.5 29 C55 38, 61 46, 70 55 L66 56.5 C59 49, 54 40, 51 30" />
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
      {/* moño */}
      <path d="M160 30 C152 16, 134 12, 131 22 C128 32, 148 35, 160 30 Z" />
      <path d="M160 30 C168 16, 186 12, 189 22 C192 32, 172 35, 160 30 Z" />
      <ellipse cx="160" cy="30.5" rx="3.6" ry="4.4" fill="currentColor" fillOpacity="0.12" />
      <path d="M158 34 C155 42, 150 50, 143 58" />
      <path d="M162 34 C165 42, 170 50, 177 58" />
    </svg>
  );
}
