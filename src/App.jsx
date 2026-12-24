import { useMemo } from "react";
import Fireworks from "./Fireworks.jsx";
import { CONFIG } from "./config.js";
import foto from "./assets/melipablo.jpeg";

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export default function App() {
  const { dia, fechaNum, diasFaltan } = useMemo(() => {
    const f = new Date(CONFIG.fecha);
    const p = (n) => String(n).padStart(2, "0");
    // La fecha se muestra siempre en hora Argentina, sin importar dónde la abra la persona.
    const z = { timeZone: "America/Argentina/Buenos_Aires" };
    const diaTxt = cap(f.toLocaleDateString("es-AR", { ...z, weekday: "long" }));
    const [d, m, y] = f.toLocaleDateString("es-AR", { ...z, day: "2-digit", month: "2-digit", year: "numeric" }).split("/");
    const faltan = Math.ceil((f - new Date()) / 86400000);
    return { dia: diaTxt, fechaNum: [p(d), p(m), y], diasFaltan: faltan };
  }, []);

  return (
    <main className="stage">
      <div className="glow g1" aria-hidden="true" />
      <div className="glow g2" aria-hidden="true" />
      <Fireworks />

      <section className="content">
        <figure className="arch" aria-hidden="true">
          <div className="arch-frame" />
          <div className="arch-img"><img src={foto} alt="" width="600" height="800" /></div>
        </figure>

        <p className="lead a1">{CONFIG.titulo}</p>
        <h1 className="big script a2">{CONFIG.grande}</h1>

        <div className="rule a3" aria-hidden="true"><i /></div>

        <p className="reserve a4">{CONFIG.reserva}</p>
        <p className="dow a5">{dia}</p>
        <p className="date a5" aria-label={fechaNum.join("/")}>
          <span>{fechaNum[0]}</span><b>·</b><span>{fechaNum[1]}</span><b>·</b><span>{fechaNum[2]}</span>
        </p>

        {diasFaltan > 0 && <p className="left a6">Faltan {diasFaltan} días</p>}

        <p className="price a7">
          <span>Valor de la tarjeta</span> <strong>{CONFIG.valorTarjeta}</strong>
        </p>
        <div className="insta a8">
          <p>Seguinos para enterarte de todo</p>
          <a href={CONFIG.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Meli y Pablo">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5.2" />
              <circle cx="12" cy="12" r="4.1" />
              <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
            </svg>
            <span>{CONFIG.instagramUser}</span>
          </a>
        </div>

        <p className="foot a9">{CONFIG.pie}</p>

        <div className="sign a10">
          <span className="with">Con amor</span>
          <p className="names script">
            <span className="n1">{CONFIG.novia}</span>
            <span className="amp">&amp;</span>
            <span className="n2">{CONFIG.novio}</span>
          </p>
        </div>
      </section>
    </main>
  );
}