"use client";

import { useEffect, useRef, useState } from "react";
import { OPEN_EVENT } from "./Envelope";

/**
 * Reproductor flotante con "Long Live" (Taylor Swift).
 * El archivo de audio debe estar en /public/music/long-live.mp3
 * (los navegadores bloquean el autoplay con sonido hasta que el usuario
 *  interactúa, así que arranca al tocar el sobre de bienvenida).
 * Si el archivo falta o no carga, el botón queda en pausa y nada se rompe.
 */
const VOLUME = 0.55;
const FADE_MS = 1500;

export default function MusicPlayer({ src = "/music/long-live.mp3" }) {
  const audioRef = useRef(null);
  const fadeRef = useRef(0);
  const [playing, setPlaying] = useState(false);

  const stopFade = () => {
    cancelAnimationFrame(fadeRef.current);
    fadeRef.current = 0;
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = VOLUME;

    // Sube el volumen de 0 a VOLUME en FADE_MS.
    // (En iPhone/iPad el volumen es de sólo lectura: ahí suena directo.)
    const fadeIn = () => {
      stopFade();
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / FADE_MS);
        audio.volume = VOLUME * k * k;
        fadeRef.current = k < 1 ? requestAnimationFrame(step) : 0;
      };
      fadeRef.current = requestAnimationFrame(step);
    };

    // La música arranca cuando se abre el sobre (ese toque es el gesto
    // que el navegador necesita para permitir el audio).
    const onOpen = () => {
      if (!audio.paused) return;
      audio.volume = 0;
      audio
        .play()
        .then(fadeIn)
        .catch(() => {
          audio.volume = VOLUME;
          setPlaying(false);
        });
    };
    window.addEventListener(OPEN_EVENT, onOpen);

    const onPlaying = () => setPlaying(true);
    const onPause = () => {
      stopFade();
      audio.volume = VOLUME;
      setPlaying(false);
    };
    const onError = () => {
      stopFade();
      setPlaying(false);
    };
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("error", onError);

    return () => {
      stopFade();
      window.removeEventListener(OPEN_EVENT, onOpen);
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("error", onError);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      stopFade();
      audio.volume = VOLUME;
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  };

  return (
    <>
      <audio ref={audioRef} src={src} loop preload="auto" />
      <button
        type="button"
        onClick={toggle}
        className={`music-btn ${playing ? "is-playing" : ""}`}
        aria-label={playing ? "Pausar música" : "Reproducir música"}
        title={playing ? "Pausar música" : "Reproducir música"}
      >
        {playing ? (
          // Ecualizador animado
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <g fill="currentColor">
              <rect className="eq eq1" x="4" y="9" width="3" height="6" rx="1.5" />
              <rect className="eq eq2" x="10.5" y="6" width="3" height="12" rx="1.5" />
              <rect className="eq eq3" x="17" y="9" width="3" height="6" rx="1.5" />
            </g>
          </svg>
        ) : (
          // Nota musical
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path
              fill="currentColor"
              d="M9 17.5a2.5 2.5 0 1 1-2.5-2.5c.34 0 .68.07 1 .19V6.2a1 1 0 0 1 .76-.97l8-2A1 1 0 0 1 17.5 4.2v9.55a2.5 2.5 0 1 1-1.5-2.29V8.06l-7 1.75v7.69z"
            />
          </svg>
        )}
      </button>
    </>
  );
}
