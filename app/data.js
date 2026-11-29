// ─────────────────────────────────────────────────────────────
//  DATOS DEL EVENTO — editá acá todo lo que necesites cambiar
// ─────────────────────────────────────────────────────────────
export const evento = {
  nombre: "Helena",
  titulo: "Mis 15",

  // Fecha
  fechaTexto: "Sábado 20 de Febrero de 2027",
  fechaISO: "2027-02-20T21:30:00-03:00", // usado por la cuenta regresiva (hora Argentina)
  horaInicio: "21:30",
  horaFin: "05:00",

  // Salón
  salon: {
    nombre: "Dos Rosas — Fiestas y Eventos",
    direccion: "Av. Rafael Núñez 3938, Cerro de las Rosas, Córdoba",
    instagram: "https://www.instagram.com/salondosrosas/reels/",
    // Consulta usada para el mapa de Google (no requiere API key)
    mapsQuery:
      "Salón Dos Rosas, Av. Rafael Núñez 3938, Cerro de las Rosas, Córdoba, Argentina",
  },

  // Dress code
  dressCode: {
    titulo: "Formal Sport",
    detalle:
      "Elegante pero cómodo. Te dejamos ideas para inspirarte (sin obligación de copiar nada).",
    // Links de Pinterest de ejemplo
    pinterestMujeres:
      "https://ar.pinterest.com/search/pins/?q=formal%20sport%20mujer%20fiesta",
    pinterestVarones:
      "https://ar.pinterest.com/search/pins/?q=formal%20sport%20hombre%20fiesta",
  },

  // Entrada / Tarjeta
  entrada: {
    valor: "$60.000",
    porPersona: "por persona",
    notaNinos:
      "Menores de 8 años no abonan. De 8 a 10 años abonan media tarjeta.",
    alias: "Gabi.1976.mp",
    fechaLimite: "30 de noviembre de 2026",
  },

  // WhatsApp para confirmar y enviar comprobante
  whatsapp: {
    numero: "5493516829729",
    display: "+54 9 351 682-9729",
  },
};

// Confirmación de asistencia ("Confirmá tu asistencia")
export const rsvp = {
  // Dirección de la aplicación web de Google Apps Script que guarda cada
  // respuesta en tu planilla (ver "Confirmaciones" en el README).
  // Ejemplo: "https://script.google.com/macros/s/XXXXXXXX/exec"
  // Si queda vacía, el botón "Enviar" abre WhatsApp con las respuestas.
  scriptUrl:
    "https://script.google.com/macros/s/AKfycbwsbmE0Ixe75arywE3VxgV9oEogdr9kI27I3ATXyf5zsUt5IkK7pzjy3qpPNwtnpEyo/exec",
};

// Link de WhatsApp con mensaje prearmado
export const whatsappLink = `https://wa.me/${
  evento.whatsapp.numero
}?text=${encodeURIComponent(
  `¡Hola! Quiero confirmar mi asistencia a los 15 de ${evento.nombre} y reservar mi tarjeta. Adjunto el comprobante de pago.`
)}`;

// Link al mapa (abre Google Maps en una pestaña nueva)
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  evento.salon.mapsQuery
)}`;

// Iframe embebido del mapa (sin API key)
export const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(
  evento.salon.mapsQuery
)}&output=embed`;

// Fotos de Helena (en /public/fotos)
export const fotos = {
  hero: { src: "/fotos/helena-hero.jpg", alt: "Helena al atardecer" },

  // Fotos de fondo (a sangre, con parallax suave). Cambiá "src" por cualquier
  // foto de /public/fotos. "foco" es el punto que siempre queda a la vista
  // (horizontal vertical, en %): ubicalo sobre la cara de Helena.
  fondoCuenta: {
    src: "/fotos/helena-retrato.jpg",
    alt: "Helena sonriendo en el balcón",
    foco: "52% 22%",
  },
  fondoPie: {
    src: "/fotos/galeria-07.jpg",
    alt: "Helena sentada en el jardín",
    foco: "58% 28%",
  },
};

// Galería
export const galeria = Array.from({ length: 10 }, (_, i) => {
  const n = String(i + 1).padStart(2, "0");
  return { src: `/fotos/galeria-${n}.jpg`, alt: `Helena — foto ${i + 1}` };
});
