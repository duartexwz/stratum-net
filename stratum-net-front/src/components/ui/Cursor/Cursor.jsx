import { useEffect, useRef } from "react";
import "./Cursor.css";

export default function Cursor() {
  const wrap = useRef(null);
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return undefined;

    document.documentElement.classList.add("has-cursor");
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;

    const aoMover = (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.current.style.transform = `translate(${x}px, ${y}px)`;
      const alvo = e.target.closest("[data-cursor]");
      const texto = alvo ? alvo.getAttribute("data-cursor") : "";
      label.current.textContent = texto || "";
      ring.current.classList.toggle("has-label", Boolean(texto));
    };

    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      ring.current.style.transform = `translate(${rx}px, ${ry}px)`;
      raf = requestAnimationFrame(loop);
    };

    const aoEntrar = () => wrap.current.classList.add("is-active");
    const aoSair = (e) => {
      if (!e.relatedTarget) wrap.current.classList.remove("is-active");
    };

    window.addEventListener("mousemove", aoMover, { passive: true });
    document.addEventListener("mouseenter", aoEntrar);
    document.addEventListener("mouseleave", aoSair);
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("mousemove", aoMover);
      document.removeEventListener("mouseenter", aoEntrar);
      document.removeEventListener("mouseleave", aoSair);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <div ref={wrap} className="custom-cursor" aria-hidden="true">
      <span ref={dot} className="cursor-dot" />
      <span ref={ring} className="cursor-ring">
        <span ref={label} className="cursor-label" />
      </span>
    </div>
  );
}
