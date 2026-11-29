"use client";

import { useEffect, useRef, useState } from "react";
import { evento } from "./data";

/**
 * Pantalla de bienvenida: un sobre cerrado que, al tocarlo, se abre,
 * deja salir la tarjeta y se transforma en la invitación.
 * El mismo toque dispara "helena:open", que hace sonar la música
 * (los navegadores sólo permiten audio después de un gesto del usuario).
 */
export const OPEN_EVENT = "helena:open";

// closed → opening (solapa + tarjeta) → revealing (la tarjeta crece y se desvanece) → done
export default function Envelope() {
  const [stage, setStage] = useState("closed");
  const timers = useRef([]);

  useEffect(() => {
    const root = document.documentElement;
    // "is-open" arranca la entrada de la portada mientras el sobre se desvanece
    if (stage === "revealing" || stage === "done") root.classList.add("is-open");
    if (stage === "done") {
      root.classList.remove("env-locked");
    } else {
      root.classList.add("env-locked");
    }
  }, [stage]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (stage !== "closed") return;
    // Debe ser síncrono dentro del gesto para que el navegador permita el audio
    window.dispatchEvent(new Event(OPEN_EVENT));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const later = (fn, ms) => timers.current.push(setTimeout(fn, ms));

    if (reduce) {
      setStage("revealing");
      later(() => setStage("done"), 600);
      return;
    }
    setStage("opening");
    later(() => setStage("revealing"), 1900);
    later(() => setStage("done"), 2900);
  };

  if (stage === "done") return null;

  return (
    <div className={`env-screen is-${stage}`}>
      <p className="env-kicker">Una celebración para recordar</p>

      <button
        type="button"
        className="env"
        onClick={open}
        aria-label="Abrir la invitación"
        disabled={stage !== "closed"}
      >
        <span className="env-back" />
        <span className="env-card">
          <span className="env-card-name">{evento.nombre}</span>
          <span className="env-card-sub">Mis XV</span>
        </span>
        <span className="env-pocket" />
        <span className="env-flap" />
        <span className="env-seal" aria-hidden="true">
          <span>H</span>
        </span>
      </button>

      <p className="env-hint">Tocá para abrir</p>
    </div>
  );
}
