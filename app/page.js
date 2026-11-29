/* eslint-disable @next/next/no-img-element */
import Countdown from "./Countdown";
import Rsvp from "./Rsvp";
import PhotoBg from "./PhotoBg";
import Cartouche from "./Cartouche";
import { Bow, Ribbon } from "./Ornaments";
import { evento, mapsLink, mapsEmbed, galeria, fotos } from "./data";

function SectionTitle({ eyebrow, children }) {
  return (
    <div className="sec-head">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="sec-title">{children}</h2>
      <Bow className="bow bow-sm" />
    </div>
  );
}

export default function Page() {
  return (
    <main className="site">
      {/* ───────── HERO ───────── */}
      <header className="hero">
        <div className="arch">
          <div className="arch-inner">
            <p className="arch-eyebrow">Te invito a celebrar</p>
            <Bow className="bow bow-hero" />
            <div className="arch-photo">
              <img src={fotos.hero.src} alt={fotos.hero.alt} />
            </div>
            <h1 className="hero-name">{evento.nombre}</h1>
            <p className="hero-sub">Mis XV</p>
            <p className="hero-date">{evento.fechaTexto}</p>
            <span className="arch-dot" aria-hidden="true" />
          </div>
        </div>
      </header>

      {/* ───────── INTRO ───────── */}
      <section className="section intro">
        <Ribbon />
        <h2 className="intro-title">Queridos invitados</h2>
        <p className="intro-text">
          Hay momentos que se sueñan durante mucho tiempo y, cuando llegan,
          se disfrutan mejor en compañía de quienes queremos. Por eso quiero
          que seas parte de esta noche tan especial.
        </p>
        <p className="intro-sign">Con cariño, {evento.nombre}</p>
        <Ribbon flip />
      </section>

      {/* ───────── CUÁNDO ───────── */}
      <Cartouche>
        <SectionTitle eyebrow="Cuándo">El gran día</SectionTitle>
        <p className="info-big">{evento.fechaTexto}</p>
        <p className="info-line">
          De {evento.horaInicio} a {evento.horaFin} hs
        </p>
      </Cartouche>

      {/* ───────── COUNTDOWN ───────── */}
      <section className="photo-section count-section">
        <PhotoBg foto={fotos.fondoCuenta} />
        <div className="photo-content">
          <h2 className="count-title">Falta cada vez menos</h2>
          <Countdown fechaISO={evento.fechaISO} />
        </div>
      </section>

      {/* ───────── DÓNDE ───────── */}
      <Cartouche>
        <SectionTitle eyebrow="Dónde">Lugar de la fiesta</SectionTitle>
        <p className="info-big">{evento.salon.nombre}</p>
        <p className="info-line">{evento.salon.direccion}</p>
        <div className="map-wrap">
          <iframe
            title="Mapa del salón"
            src={mapsEmbed}
            width="100%"
            height="300"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="btn-row">
          <a className="btn btn-light" href={mapsLink} target="_blank" rel="noopener noreferrer">
            Cómo llegar
          </a>
          <a className="btn btn-light" href={evento.salon.instagram} target="_blank" rel="noopener noreferrer">
            Ver salón en Instagram
          </a>
        </div>
      </Cartouche>

      {/* ───────── DRESS CODE ───────── */}
      <section className="section dress">
        <SectionTitle eyebrow="Dress code">{evento.dressCode.titulo}</SectionTitle>
        <p className="dress-detail">{evento.dressCode.detalle}</p>
        <div className="btn-row">
          <a className="btn btn-solid" href={evento.dressCode.pinterestMujeres} target="_blank" rel="noopener noreferrer">
            Ideas para ellas
          </a>
          <a className="btn btn-solid" href={evento.dressCode.pinterestVarones} target="_blank" rel="noopener noreferrer">
            Ideas para ellos
          </a>
        </div>
      </section>

      {/* ───────── GALERÍA ───────── */}
      <section className="section gallery-section">
        <SectionTitle eyebrow="Recuerdos">Galería</SectionTitle>
        <div className="gallery">
          {galeria.map((f) => (
            <img key={f.src} src={f.src} alt={f.alt} loading="lazy" />
          ))}
        </div>
      </section>

      {/* ───────── CONFIRMACIÓN ───────── */}
      <Cartouche className="rsvp" id="confirmar">
        <SectionTitle eyebrow="Confirmación">Confirmá tu asistencia</SectionTitle>
        <p className="rsvp-intro">
          Contanos si venís y dejanos la canción que no puede faltar en la pista.
        </p>
        <Rsvp />
      </Cartouche>

      {/* ───────── FOOTER ───────── */}
      <footer className="photo-section footer">
        <PhotoBg foto={fotos.fondoPie} />
        <div className="photo-content">
          <Bow className="bow bow-footer" />
          <p className="footer-name">{evento.nombre}</p>
          <p className="footer-date">{evento.fechaTexto}</p>
          <p className="footer-tag">¡Te espero!</p>
        </div>
      </footer>
    </main>
  );
}
