"use client";

import { useEffect, useRef, useState } from "react";

// Cuánto se desplaza la foto (fracción del alto de la sección, hacia cada lado).
// Debe coincidir con el sobrante que deja .photo-bg img en globals.css (top: -12%; height: 124%).
const RANGO = 0.12;

// En iPhone/iPad el parallax es poco confiable: ahí la foto queda fija.
function esIOS() {
  const ua = navigator.userAgent;
  return /iP(hone|od|ad)/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

/**
 * Foto de fondo a sangre para una sección, con capa oscura para el texto.
 * Se carga sólo cuando la sección se acerca a la pantalla y se mueve más
 * lento que el contenido (parallax suave). Sin parallax en iOS y con
 * "reducir movimiento".
 *   foto: { src, alt, foco }   (foco = object-position, p. ej. "50% 25%")
 */
export default function PhotoBg({ foto }) {
  const wrapRef = useRef(null);
  const imgRef = useRef(null);
  const [src, setSrc] = useState(null);
  const [estatico, setEstatico] = useState(false);
  const [cargada, setCargada] = useState(false);

  // Carga diferida: pide la foto recién cuando la sección está cerca.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setSrc(foto.src);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setSrc(foto.src);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [foto.src]);

  // Parallax: desplaza la foto según la posición de la sección en pantalla.
  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ios = esIOS();
    let visible = false;
    let raf = 0;

    const pintar = () => {
      raf = 0;
      const r = wrap.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 cuando la sección entra por abajo, +1 cuando sale por arriba
      let p = (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2);
      p = Math.max(-1, Math.min(1, p));
      img.style.transform = `translate3d(0, ${(p * RANGO * r.height).toFixed(1)}px, 0)`;
    };
    const pedir = () => {
      if (visible && !raf) raf = requestAnimationFrame(pintar);
    };

    const io = new IntersectionObserver((entries) => {
      visible = entries.some((e) => e.isIntersecting);
      pedir();
    });

    const activar = () => {
      const quieto = ios || mq.matches;
      setEstatico(quieto);
      io.disconnect();
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      if (quieto) {
        img.style.transform = "";
        return;
      }
      io.observe(wrap);
      window.addEventListener("scroll", pedir, { passive: true });
      window.addEventListener("resize", pedir);
      pintar();
    };

    activar();
    mq.addEventListener?.("change", activar);
    return () => {
      mq.removeEventListener?.("change", activar);
      io.disconnect();
      window.removeEventListener("scroll", pedir);
      window.removeEventListener("resize", pedir);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`photo-bg${estatico ? " is-static" : ""}${cargada ? " is-loaded" : ""}`}
      style={{ "--foco": foto.foco || "50% 50%" }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src || undefined}
        alt={foto.alt}
        decoding="async"
        onLoad={() => setCargada(true)}
      />
      <span className="photo-veil" aria-hidden="true" />
    </div>
  );
}
