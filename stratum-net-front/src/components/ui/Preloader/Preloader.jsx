import { useEffect, useState } from "react";
import logo from "../../../assets/LogoMarca.jpg";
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
        <img src={logo} />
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
