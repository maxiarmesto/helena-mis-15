"use client";

import { useEffect, useRef, useState } from "react";

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const r = (v) => Math.round(v * 100) / 100;

// Medidas del marco según el ancho real de la caja: así las esquinas y los
// arcos conservan su proporción y solo se estiran los lados rectos.
function medidas(w) {
  return {
    n: r(clamp(w * 0.035, 14, 24)), // radio de las muescas de las esquinas
    a: r(clamp(w * 0.06, 16, 48)), // cuánto sube el arco hacia el centro
  };
}

// Contorno tipo cartucho: arco suave arriba y abajo (más alto en el centro),
// muescas cóncavas en las cuatro esquinas y lados rectos.
function cartouchePath(x0, y0, x1, y1, n, a) {
  const c = x1 - x0 - 2 * n; // cuerda del arco
  const R = r((c * c) / 4 / (2 * a) + a / 2); // radio del arco de flecha "a"
  return [
    `M${r(x0)} ${r(y0 + a + n)}`,
    `A${n} ${n} 0 0 0 ${r(x0 + n)} ${r(y0 + a)}`,
    `A${R} ${R} 0 0 1 ${r(x1 - n)} ${r(y0 + a)}`,
    `A${n} ${n} 0 0 0 ${r(x1)} ${r(y0 + a + n)}`,
    `L${r(x1)} ${r(y1 - a - n)}`,
    `A${n} ${n} 0 0 0 ${r(x1 - n)} ${r(y1 - a)}`,
    `A${R} ${R} 0 0 1 ${r(x0 + n)} ${r(y1 - a)}`,
    `A${n} ${n} 0 0 0 ${r(x0)} ${r(y1 - a - n)}`,
    "Z",
  ].join(" ");
}

const INSET = 8; // separación entre el borde y la línea crema

export default function Cartouche({ as: Tag = "section", className = "", id, children }) {
  const ref = useRef(null);
  const [size, setSize] = useState(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const medir = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      setSize((s) => (s && s.w === w && s.h === h ? s : { w, h }));
    };
    medir();
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const m = size ? medidas(size.w) : null;
  const style = m ? { "--arch": `${m.a}px`, "--notch": `${m.n}px` } : undefined;

  return (
    <Tag
      ref={ref}
      className={`block ${className}`.trim()}
      id={id}
      data-framed={size ? "1" : "0"}
      style={style}
    >
      {size && (
        <svg
          className="block-frame"
          viewBox={`0 0 ${size.w} ${size.h}`}
          width={size.w}
          height={size.h}
          aria-hidden="true"
          focusable="false"
        >
          <path className="block-frame-fill" d={cartouchePath(0, 0, size.w, size.h, m.n, m.a)} />
          <path
            className="block-frame-line"
            d={cartouchePath(INSET, INSET, size.w - INSET, size.h - INSET, m.n, m.a)}
          />
        </svg>
      )}
      {children}
    </Tag>
  );
}
