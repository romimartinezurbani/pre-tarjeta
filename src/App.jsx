import { useMemo } from "react";
import Fireworks from "./Fireworks.jsx";
import { CONFIG } from "./config.js";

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
        <p className="foot a8">{CONFIG.pie}</p>

        <div className="sign a9">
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