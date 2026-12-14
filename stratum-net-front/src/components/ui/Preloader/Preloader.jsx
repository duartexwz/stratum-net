import { useEffect, useState } from "react";
import "./Preloader.css";

export default function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 1900);
    const onLoad = () => setTimeout(() => setDone(true), 600);
    window.addEventListener("load", onLoad);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <div id="preloader" className={`preloader ${done ? "is-done" : ""}`} aria-hidden="true">
      <div className="preloader-inner">
        <svg className="preloader-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle
            className="draw"
            cx="32"
            cy="32"
            r="24"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <path
            className="draw draw-2"
            d="M40 22c-3.4-3-9.4-3.4-12.6-.2-3.6 3.6-1.4 8 3 9.4l4.6 1.4c4.6 1.4 6.6 6 2.8 9.6-3.4 3.2-9.2 2.8-12.8-.4"
            stroke="currentColor"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <circle className="draw draw-2" cx="52" cy="13" r="4" fill="currentColor" stroke="none" />
        </svg>
        <div className="preloader-word" aria-hidden="true">
          <span>Stratum</span>
          <span className="preloader-word-accent">Net</span>
        </div>
        <div className="preloader-bar">
          <span />
        </div>
      </div>
    </div>
  );
}
