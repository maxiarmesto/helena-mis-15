"use client";

import { useState } from "react";
import { Bow } from "./Ornaments";
import { evento, rsvp } from "./data";

const MAX_PERSONAS = 10;

// Arma los datos que se envían (los mismos nombres que espera apps-script/rsvp.gs)
function armarRespuesta({ nombre, asistencia, personas, restricciones, cancion }) {
  const viene = asistencia === "si";
  return {
    nombre: nombre.trim(),
    asistencia: viene ? "Sí" : "No",
    personas: viene ? String(personas) : "0",
    restricciones: viene ? restricciones.trim() : "",
    cancion: viene ? cancion.trim() : "",
  };
}

// Mensaje de WhatsApp con las mismas respuestas (se usa si no hay planilla configurada)
function linkWhatsApp(r) {
  const lineas = [
    `¡Hola! Te confirmo para los 15 de ${evento.nombre}:`,
    `• Nombre: ${r.nombre}`,
    `• ¿Voy?: ${r.asistencia}`,
  ];
  if (r.asistencia === "Sí") {
    lineas.push(`• Personas: ${r.personas}`);
    if (r.restricciones) lineas.push(`• Restricciones alimentarias: ${r.restricciones}`);
    if (r.cancion) lineas.push(`• Canción para la fiesta: ${r.cancion}`);
  }
  return `https://wa.me/${evento.whatsapp.numero}?text=${encodeURIComponent(
    lineas.join("\n")
  )}`;
}

export default function Rsvp() {
  const [nombre, setNombre] = useState("");
  const [asistencia, setAsistencia] = useState(""); // "si" | "no"
  const [personas, setPersonas] = useState(1);
  const [restricciones, setRestricciones] = useState("");
  const [cancion, setCancion] = useState("");
  const [estado, setEstado] = useState("idle"); // idle | enviando | listo | error
  const [errores, setErrores] = useState({});

  const viene = asistencia === "si";

  // Al corregir un campo se borra su mensaje de error
  const limpiarError = (campo) =>
    setErrores((prev) => {
      if (!prev[campo]) return prev;
      const { [campo]: _quitado, ...resto } = prev;
      return resto;
    });

  function validar() {
    const e = {};
    if (!nombre.trim()) e.nombre = "Contanos tu nombre.";
    if (!asistencia) e.asistencia = "Elegí si venís o no.";
    if (viene) {
      const n = Number(personas);
      if (!Number.isInteger(n) || n < 1 || n > MAX_PERSONAS) {
        e.personas = `Poné un número entre 1 y ${MAX_PERSONAS}.`;
      }
    }
    return e;
  }

  async function enviar(ev) {
    ev.preventDefault();
    const e = validar();
    setErrores(e);
    if (Object.keys(e).length) return;

    const r = armarRespuesta({ nombre, asistencia, personas, restricciones, cancion });

    // Sin planilla configurada: se abre WhatsApp con las respuestas
    if (!rsvp.scriptUrl) {
      window.open(linkWhatsApp(r), "_blank", "noopener,noreferrer");
      setEstado("listo");
      return;
    }

    setEstado("enviando");
    try {
      // Google Apps Script no devuelve cabeceras CORS: se envía en modo "no-cors"
      // (la respuesta no se puede leer, pero el dato llega a la planilla).
      await fetch(rsvp.scriptUrl, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams(r),
      });
      setEstado("listo");
    } catch {
      setEstado("error");
    }
  }

  if (estado === "listo") {
    return (
      <div className="rsvp-card rsvp-done" role="status">
        <p className="rsvp-thanks">¡Gracias!</p>
        <p className="rsvp-done-title">Tu respuesta llegó 💙</p>
        <p className="rsvp-done-text">
          {viene
            ? `¡Qué alegría! Nos vemos el ${evento.fechaTexto.toLowerCase()}.`
            : "Te vamos a extrañar. ¡Gracias por avisar!"}
        </p>
      </div>
    );
  }

  const enviando = estado === "enviando";

  return (
    <form className="rsvp-card" onSubmit={enviar} noValidate>
      <div className="rsvp-field">
        <label htmlFor="rsvp-nombre">Nombre y apellido</label>
        <input
          id="rsvp-nombre"
          type="text"
          autoComplete="name"
          value={nombre}
          onChange={(e) => {
            setNombre(e.target.value);
            limpiarError("nombre");
          }}
          aria-invalid={!!errores.nombre}
          aria-describedby={errores.nombre ? "rsvp-nombre-err" : undefined}
          required
        />
        {errores.nombre && (
          <p className="rsvp-error" id="rsvp-nombre-err">{errores.nombre}</p>
        )}
      </div>

      <fieldset className="rsvp-field">
        <legend>¿Venís?</legend>
        <div className="rsvp-choice" role="radiogroup" aria-describedby={errores.asistencia ? "rsvp-asis-err" : undefined}>
          <button
            type="button"
            role="radio"
            aria-checked={asistencia === "si"}
            className={asistencia === "si" ? "is-on" : ""}
            onClick={() => {
              setAsistencia("si");
              limpiarError("asistencia");
            }}
          >
            Sí, voy
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={asistencia === "no"}
            className={asistencia === "no" ? "is-on" : ""}
            onClick={() => {
              setAsistencia("no");
              limpiarError("asistencia");
            }}
          >
            No puedo
          </button>
        </div>
        {errores.asistencia && (
          <p className="rsvp-error" id="rsvp-asis-err">{errores.asistencia}</p>
        )}
      </fieldset>

      {viene && (
        <div className="rsvp-extra">
          <div className="rsvp-field">
            <label htmlFor="rsvp-personas">Cantidad de personas</label>
            <input
              id="rsvp-personas"
              type="number"
              inputMode="numeric"
              min={1}
              max={MAX_PERSONAS}
              value={personas}
              onChange={(e) => {
                setPersonas(e.target.value);
                limpiarError("personas");
              }}
              aria-invalid={!!errores.personas}
              aria-describedby={errores.personas ? "rsvp-personas-err" : undefined}
            />
            {errores.personas && (
              <p className="rsvp-error" id="rsvp-personas-err">{errores.personas}</p>
            )}
          </div>

          <div className="rsvp-field">
            <label htmlFor="rsvp-restricciones">
              Restricciones alimentarias <span className="rsvp-opt">(opcional)</span>
            </label>
            <input
              id="rsvp-restricciones"
              type="text"
              placeholder="vegetariano, celíaco…"
              value={restricciones}
              onChange={(e) => setRestricciones(e.target.value)}
            />
          </div>

          <div className="rsvp-field">
            <label htmlFor="rsvp-cancion">
              Una canción para la fiesta <span className="rsvp-opt">(opcional)</span>
            </label>
            <input
              id="rsvp-cancion"
              type="text"
              placeholder="Canción – artista"
              value={cancion}
              onChange={(e) => setCancion(e.target.value)}
            />
          </div>
        </div>
      )}

      {estado === "error" && (
        <p className="rsvp-error rsvp-error-send" role="alert">
          No pudimos enviar tu respuesta. Revisá tu conexión y probá de nuevo.
        </p>
      )}

      <button type="submit" className="btn btn-solid rsvp-submit" disabled={enviando}>
        {enviando ? "Enviando…" : estado === "error" ? "Reintentar" : "Enviar"}
      </button>
      <Bow className="bow rsvp-bow" />
    </form>
  );
}
