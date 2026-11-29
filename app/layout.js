import { Pinyon_Script, Forum, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { evento } from "./data";
import MusicPlayer from "./MusicPlayer";
import Envelope from "./Envelope";

// Caligráfica para el nombre
const script = Pinyon_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

// Serif alta y angosta para títulos en mayúsculas
const display = Forum({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

// Serif clásica para el texto
const serif = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  title: `${evento.nombre} · ${evento.titulo}`,
  description: `Te invito a celebrar mis 15 años · ${evento.fechaTexto} · ${evento.salon.nombre}`,
};

export const viewport = {
  themeColor: "#6b4f3d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="env-locked">
      <body className={`${script.variable} ${display.variable} ${serif.variable}`}>
        <Envelope />
        {children}
        <MusicPlayer />
      </body>
    </html>
  );
}
