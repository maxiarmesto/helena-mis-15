import Countdown from "./Countdown";
import {
  evento,
  whatsappLink,
  mapsLink,
  mapsEmbed,
  galeria,
} from "./data";

function Sprig() {
  return (
    <svg
      className="sprig"
      viewBox="0 0 120 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M10 20 H110" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
      {[22, 38, 54, 70, 86].map((x, i) => (
        <ellipse
          key={x}
          cx={x}
          cy={i % 2 === 0 ? 12 : 28}
          rx="7"
          ry="3.2"
          transform={`rotate(${i % 2 === 0 ? -28 : 28} ${x} ${i % 2 === 0 ? 12 : 28})`}
          fill="currentColor"
          opacity="0.85"
        />
      ))}
      <circle cx="60" cy="20" r="2.4" fill="currentColor" />
    </svg>
  );
}

function SectionTitle({ eyebrow, children }) {
  return (
    <div className="sec-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="sec-title">{children}</h2>
      <Sprig />
    </div>
  );
}

export default function Page() {
  return (
    <main>
      {/* ───────── HERO ───────── */}
      <header className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="hero-eyebrow">Te invito a celebrar</p>
          <h1 className="hero-name">{evento.nombre}</h1>
          <p className="hero-sub">Mis quince años</p>
          <div className="hero-date">
            <span>{evento.fechaTexto}</span>
          </div>
        </div>
        <div className="hero-scroll" aria-hidden="true">
          <span />
        </div>
      </header>

      {/* ───────── INTRO ───────── */}
      <section className="section intro">
        <Sprig />
        <p className="intro-text">
          Hay momentos que se sueñan durante mucho tiempo y, cuando llegan,
          se disfrutan mejor en compañía de quienes queremos. Por eso quiero
          que seas parte de esta noche tan especial.
        </p>
        <p className="intro-sign">Con cariño, {evento.nombre}</p>
      </section>

      {/* ───────── COUNTDOWN ───────── */}
      <section className="section count-section">
        <p className="eyebrow">Falta cada vez menos</p>
        <Countdown fechaISO={evento.fechaISO} />
      </section>

      {/* ───────── CUÁNDO ───────── */}
      <section className="section">
        <SectionTitle eyebrow="Cuándo">El gran día</SectionTitle>
        <div className="info-card">
          <p className="info-big">{evento.fechaTexto}</p>
          <p className="info-line">
            De {evento.horaInicio} a {evento.horaFin} hs
          </p>
        </div>
      </section>

      {/* ───────── DÓNDE ───────── */}
      <section className="section">
        <SectionTitle eyebrow="Dónde">Lugar de la fiesta</SectionTitle>
        <div className="info-card">
          <p className="info-big">{evento.salon.nombre}</p>
          <p className="info-line">{evento.salon.direccion}</p>
          <div className="map-wrap">
            <iframe
              title="Mapa del salón"
              src={mapsEmbed}
              width="100%"
              height="320"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
          <div className="btn-row">
            <a className="btn btn-olive" href={mapsLink} target="_blank" rel="noopener noreferrer">
              Cómo llegar
            </a>
            <a className="btn btn-ghost" href={evento.salon.instagram} target="_blank" rel="noopener noreferrer">
              Ver salón en Instagram
            </a>
          </div>
        </div>
      </section>

      {/* ───────── DRESS CODE ───────── */}
      <section className="section dress">
        <SectionTitle eyebrow="Dress code">{evento.dressCode.titulo}</SectionTitle>
        <p className="dress-detail">{evento.dressCode.detalle}</p>
        <div className="btn-row">
          <a className="btn btn-olive" href={evento.dressCode.pinterestMujeres} target="_blank" rel="noopener noreferrer">
            Ideas para ellas
          </a>
          <a className="btn btn-olive" href={evento.dressCode.pinterestVarones} target="_blank" rel="noopener noreferrer">
            Ideas para ellos
          </a>
        </div>
      </section>

      {/* ───────── GALERÍA ───────── */}
      <section className="section">
        <SectionTitle eyebrow="Recuerdos">Galería</SectionTitle>
        <div className="gallery">
          {galeria.map((f) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={f.src} src={f.src} alt={f.alt} loading="lazy" />
          ))}
        </div>
        <p className="gallery-note">
          Las fotos son de ejemplo y se reemplazarán por las de Helena ✨
        </p>
      </section>

      {/* ───────── CONFIRMACIÓN / PAGO ───────── */}
      <section className="section rsvp">
        <SectionTitle eyebrow="Confirmá tu lugar">Reservá tu tarjeta</SectionTitle>
        <p className="rsvp-intro">
          Para asegurar tu lugar te pedimos abonar la tarjeta por
          transferencia.
        </p>

        <div className="price">
          <span className="price-amount">{evento.entrada.valor}</span>
          <span className="price-per">{evento.entrada.porPersona}</span>
        </div>
        <p className="kids-note">{evento.entrada.notaNinos}</p>

        <div className="alias-box">
          <span className="alias-label">Alias para transferir</span>
          <span className="alias-value">{evento.entrada.alias}</span>
        </div>

        <p className="deadline">
          Fecha límite para reservar:{" "}
          <strong>{evento.entrada.fechaLimite}</strong>
        </p>

        <a className="wa-btn" href={whatsappLink} target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path
              fill="currentColor"
              d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.8 14.06c-.24.68-1.42 1.31-1.95 1.36-.5.05-1.13.26-3.74-.78-3.14-1.24-5.15-4.45-5.31-4.66-.15-.2-1.26-1.68-1.26-3.2s.8-2.27 1.08-2.58c.28-.31.61-.39.81-.39.2 0 .41 0 .58.01.19.01.43-.07.68.52.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.49-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.29.77 1.27 1.65 2.06 1.14 1.02 2.1 1.33 2.39 1.48.29.15.46.13.63-.08.17-.2.73-.85.92-1.14.19-.29.39-.24.65-.15.27.1 1.71.81 2 .96.29.15.49.22.56.34.07.12.07.68-.17 1.36z"
            />
          </svg>
          Confirmar y enviar comprobante
        </a>
        <p className="wa-note">WhatsApp: {evento.whatsapp.display}</p>
      </section>

      {/* ───────── FOOTER ───────── */}
      <footer className="footer">
        <Sprig />
        <p className="footer-name">{evento.nombre}</p>
        <p className="footer-date">{evento.fechaTexto}</p>
        <p className="footer-tag">¡Te espero! 💛</p>
      </footer>
    </main>
  );
}
