import { useEffect, useRef, useState } from "react";
import "./LivePanel.css";

const EVENTOS = [
  { tipo: "ok", texto: "Ping estável", detalhe: "8 ms · Link principal" },
  { tipo: "ok", texto: "Backup de configuração concluído", detalhe: "Rack A · Switch core" },
  { tipo: "info", texto: "Novo dispositivo conectado", detalhe: "Wi-Fi Corporativo" },
  { tipo: "ok", texto: "Verificação de segurança concluída", detalhe: "Firewall · Sem ameaças" },
  { tipo: "aviso", texto: "Queda de link detectada", detalhe: "3 min · Failover ativado" },
  { tipo: "ok", texto: "Firmware atualizado", detalhe: "Access Point · Sala 2" },
  { tipo: "info", texto: "Câmera IP online", detalhe: "CFTV · Recepção" },
  { tipo: "ok", texto: "Alerta resolvido", detalhe: "Latência normalizada" },
];

const LOCAIS = ["Matriz", "Filial Sul", "Recepção", "CPD", "Almoxarifado", "Sala de reuniões"];

function agora() {
  return new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
}

export default function LivePanel() {
  const [eventos, setEventos] = useState(() =>
    EVENTOS.slice(0, 3).map((ev, i) => ({ ...ev, id: i, hora: agora(), local: LOCAIS[i % LOCAIS.length] }))
  );
  const [kpi, setKpi] = useState({ dispositivos: 12, latencia: 8, uptime: "99,98%" });
  const contador = useRef(3);

  useEffect(() => {
    const timer = setInterval(() => {
      const idx = contador.current % EVENTOS.length;
      const ev = EVENTOS[idx];
      contador.current += 1;
      setEventos((anteriores) => [
        { ...ev, id: Date.now(), hora: agora(), local: LOCAIS[Math.floor(Math.random() * LOCAIS.length)] },
        ...anteriores.slice(0, 4),
      ]);
      setKpi((anterior) => ({
        dispositivos: 10 + Math.floor(Math.random() * 5),
        latencia: 6 + Math.floor(Math.random() * 9),
        uptime: anterior.uptime,
      }));
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="live-panel" aria-label="Painel ilustrativo de monitoramento da rede">
      <div className="live-top">
        <p className="live-title">
          <span className="live-dot" aria-hidden="true" />
          Rede ao vivo
        </p>
        <span className="live-badge">Simulação ilustrativa</span>
      </div>

      <div className="live-kpis">
        <div className="live-kpi">
          <strong>{kpi.dispositivos}</strong>
          <span>dispositivos online</span>
        </div>
        <div className="live-kpi">
          <strong>{kpi.latencia} ms</strong>
          <span>latência média</span>
        </div>
        <div className="live-kpi">
          <strong>{kpi.uptime}</strong>
          <span>uptime do mês</span>
        </div>
      </div>

      <ul className="live-feed" aria-live="polite">
        {eventos.map((ev) => (
          <li className="live-event" key={ev.id}>
            <span className={`ev-ico ev-${ev.tipo}`} aria-hidden="true">
              {ev.tipo === "aviso" ? (
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <path d="M12 8v5M12 16.5h.01M10.3 3.9 2.8 17a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                </svg>
              ) : ev.tipo === "info" ? (
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 11v5M12 8h.01" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m5 12.5 4.2 4.2L19 7" />
                </svg>
              )}
            </span>
            <span className="ev-text">
              <strong>{ev.texto}</strong>
              <small>
                {ev.local} · {ev.detalhe}
              </small>
            </span>
            <span className="ev-hora">{ev.hora}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
