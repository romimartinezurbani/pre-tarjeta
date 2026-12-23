import { useEffect, useRef } from "react";

// Fuegos artificiales blancos en un canvas transparente (el verde es el fondo de la página).
export default function Fireworks() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, dpr = 1, raf = 0, last = performance.now(), next = 400;
    const rockets = [];
    const sparks = [];

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const launch = () => {
      const x = W * (0.12 + Math.random() * 0.76);
      rockets.push({
        x, y: H + 10,
        tx: x + (Math.random() - 0.5) * W * 0.12,
        ty: H * (0.12 + Math.random() * 0.4),
        v: H * (0.55 + Math.random() * 0.25), // px/s
        trail: [],
      });
    };

    const burst = (x, y) => {
      const n = (W < 600 ? 55 : 80) + Math.floor(Math.random() * 30);
      const power = Math.min(W, 900) * (0.16 + Math.random() * 0.1);
      const ring = Math.random() < 0.4; // algunos estallidos en anillo
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.1;
        const s = ring ? power : power * (0.25 + Math.random() * 0.75);
        sparks.push({
          x, y, px: x, py: y,
          vx: Math.cos(a) * s, vy: Math.sin(a) * s,
          life: 0, max: 1.3 + Math.random() * 0.9,
          size: 1 + Math.random() * 1.4,
          tw: Math.random() * 6,
        });
      }
    };

    const frame = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // estela: borra de a poco lo dibujado
      ctx.globalCompositeOperation = "destination-out";
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      next -= dt * 1000;
      if (next <= 0) {
        launch();
        next = (reduce ? 3200 : 1300) + Math.random() * (reduce ? 2000 : 1600);
        if (!reduce && Math.random() < 0.3) setTimeout(launch, 280);
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        const dx = r.tx - r.x, dy = r.ty - r.y, d = Math.hypot(dx, dy);
        const step = r.v * dt;
        if (d <= step) { burst(r.tx, r.ty); rockets.splice(i, 1); continue; }
        r.x += (dx / d) * step; r.y += (dy / d) * step;
        r.trail.push([r.x, r.y]);
        if (r.trail.length > 10) r.trail.shift();
        r.trail.forEach(([tx, ty], k) => {
          ctx.fillStyle = `rgba(255,255,255,${(k / r.trail.length) * 0.7})`;
          ctx.beginPath(); ctx.arc(tx, ty, 1.3, 0, 7); ctx.fill();
        });
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life += dt;
        if (p.life >= p.max) { sparks.splice(i, 1); continue; }
        p.vx *= 0.985; p.vy = p.vy * 0.985 + 55 * dt; // fricción + gravedad suave
        p.px = p.x; p.py = p.y;
        p.x += p.vx * dt; p.y += p.vy * dt;
        const t = p.life / p.max;
        const tw = 0.65 + 0.35 * Math.sin(p.life * 22 + p.tw);
        ctx.strokeStyle = `rgba(255,255,255,${(1 - t) * tw})`;
        ctx.lineWidth = p.size * (1 - t * 0.5);
        ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(p.px, p.py); ctx.lineTo(p.x, p.y); ctx.stroke();
      }

      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  return <canvas ref={ref} className="fireworks" aria-hidden="true" />;
}
