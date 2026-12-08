import "../styles/Particles.css";
import { useEffect, useRef } from "react";

export default function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cv = ref.current, ctx = cv.getContext("2d");
    let w, h, raf;
    const pts = Array.from({ length: 55 }, () => ({
      x: Math.random(), y: Math.random(),
      vx: (Math.random() - 0.5) * 2e-4, vy: (Math.random() - 0.5) * 2e-4,
      r: Math.random() * 1.6 + 0.4,
    }));
    const size = () => { w = cv.width = innerWidth; h = cv.height = innerHeight; };
    size();
    addEventListener("resize", size);
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pts.forEach((p) => {
        p.x = (p.x + p.vx + 1) % 1;
        p.y = (p.y + p.vy + 1) % 1;
        ctx.beginPath();
        ctx.arc(p.x * w, p.y * h, p.r, 0, 7);
        ctx.fillStyle = "rgba(120,200,255,.55)";
        ctx.fill();
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", size); };
  }, []);
  return <canvas ref={ref} className="pt" aria-hidden="true" />;
}
