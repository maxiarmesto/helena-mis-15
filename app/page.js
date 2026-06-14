import Countdown from "./Countdown";
import { evento, mapsLink, mapsEmbed, galeria } from "./data";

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
