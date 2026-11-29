"use client";

import { useEffect, useRef, useState } from "react";
import { evento } from "./data";

/**
 * Pantalla de bienvenida: un sobre cerrado que, al tocarlo, rompe el sello,
 * abre la solapa, deja salir la tarjeta y la tarjeta crece hasta convertirse
 * en el arco de la portada.
 * El mismo toque dispara "helena:open", que hace sonar la música
 * (los navegadores sólo permiten audio después de un gesto del usuario).
 */
export const OPEN_EVENT = "helena:open";

// Línea de tiempo (ms desde el toque)
const MORPH_AT = 1450; // la tarjeta ya salió del sobre
const MORPH_MS = 1000; // la tarjeta crece hasta el arco
const REDUCED_MS = 600; // fundido simple con "reducir movimiento"

// closed → opening (sello, solapa, tarjeta) → morphing (tarjeta → arco) → done
export default function Envelope() {
  const [stage, setStage] = useState("closed");
  const started = useRef(false);
  const timers = useRef([]);
  const cardRef = useRef(null);
  const morphRef = useRef(null);

  useEffect(() => {
    // El sobre siempre arranca arriba de todo: no restaurar el scroll previo
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

  // Muestra la portada debajo del sobre y libera el scroll.
  // Se hace antes de desmontar el sobre para que nunca haya un cuadro vacío.
  // Puede llamarse dos veces (animación + respaldo): es idempotente.
  const finish = () => {
    const root = document.documentElement;
    root.classList.add("is-open");
    root.classList.remove("env-locked");
    requestAnimationFrame(() => setStage("done"));
  };

  const morph = () => {
    const card = cardRef.current;
    const el = morphRef.current;
    const arch = document.querySelector(".hero .arch");
    if (!card || !el || !arch) return finish();

    const c = card.getBoundingClientRect();
    const a = arch.getBoundingClientRect();
    const sx = c.width / a.width;
    const sy = c.height / a.height;

    // La "tarjeta viva" se ubica donde está el arco y se escala al tamaño de
    // la tarjeta (FLIP): sólo se animan transform y opacity.
    const vars = {
      left: `${a.left}px`,
      top: `${a.top}px`,
      width: `${a.width}px`,
      height: `${a.height}px`,
      "--card-w": `${c.width}px`,
      "--card-h": `${c.height}px`,
      "--inv-x": String(1 / sx),
      "--inv-y": String(1 / sy),
    };
    Object.entries(vars).forEach(([k, v]) => el.style.setProperty(k, v));

    const ease = "cubic-bezier(0.65, 0, 0.25, 1)";
    const opts = { duration: MORPH_MS, easing: ease, fill: "both" };
    const from = `translate(${c.left - a.left}px, ${c.top - a.top}px) scale(${sx}, ${sy})`;
    const anims = [
      el.animate(
        [
          { transform: from, borderRadius: `${4 / sx}px / ${4 / sy}px` },
          { transform: "none", borderRadius: `${a.width / 2}px` },
        ],
        opts
      ),
      el.querySelector(".env-morph-ring").animate(
        [{ opacity: 0 }, { opacity: 1, offset: 0.45 }, { opacity: 1 }],
        opts
      ),
      el.querySelector(".env-morph-label").animate(
        [{ opacity: 1 }, { opacity: 0, offset: 0.3 }, { opacity: 0 }],
        { ...opts, easing: "linear" }
      ),
    ];

    setStage("morphing");
    // Fallback por si el navegador no completa la animación
    later(finish, MORPH_MS + 400);
    anims[0].finished.then(finish, () => {});
  };

  const open = () => {
    if (started.current) return;
    started.current = true;
    // Debe ser síncrono dentro del gesto para que el navegador permita el audio
    window.dispatchEvent(new Event(OPEN_EVENT));
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || typeof Element.prototype.animate !== "function") {
      setStage("fading");
      document.documentElement.classList.add("is-open");
      later(finish, REDUCED_MS);
      return;
    }
    setStage("opening");
    later(morph, MORPH_AT);
  };

  if (stage === "done") return null;

  return (
    <div className={`env-screen is-${stage}`}>
      <span className="env-backdrop" aria-hidden="true" />
      <p className="env-kicker">Una celebración para recordar</p>

      <button
        type="button"
        className="env"
        onClick={open}
        aria-label="Abrir la invitación"
        disabled={stage !== "closed"}
      >
        <span className="env-back" />
        <span className="env-card" ref={cardRef}>
          <span className="env-card-name">{evento.nombre}</span>
          <span className="env-card-sub">Mis XV</span>
        </span>
        <span className="env-pocket" />
        <span className="env-flap" />
        <span className="env-seal" aria-hidden="true">
          <span className="env-seal-half is-left">
            <span>H</span>
          </span>
          <span className="env-seal-half is-right">
            <span>H</span>
          </span>
        </span>
      </button>

      <p className="env-hint">Tocá para abrir</p>

      <span className="env-morph" ref={morphRef} aria-hidden="true">
        <span className="env-morph-ring" />
        <span className="env-morph-inner" />
        <span className="env-morph-label">
          <span className="env-card-name">{evento.nombre}</span>
          <span className="env-card-sub">Mis XV</span>
        </span>
      </span>
    </div>
  );
}
