import { useEffect, useRef, useState } from "react";
import "./CardEstatisticas.css";

const ITENS = [
  { prefixo: "Menos de ", valor: 2, sufixo: "h", descricao: "Tempo de resposta" },
  { prefixo: "", valor: 100, sufixo: "%", descricao: "Projetos sob medida" },
  { texto: "24/7", descricao: "Monitoramento disponível" },
  { prefixo: "", valor: 12, sufixo: " meses", descricao: "Garantia na instalação" },
];

function Contador({ prefixo, valor, sufixo }) {
  const ref = useRef(null);
  const [atual, setAtual] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        observer.disconnect();
        const inicio = performance.now();
        const duracao = 1300;
        const passo = (agora) => {
          const t = Math.min((agora - inicio) / duracao, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          setAtual(Math.round(valor * eased));
          if (t < 1) requestAnimationFrame(passo);
        };
        requestAnimationFrame(passo);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [valor, sufixo]);

  return (
    <h3 ref={ref} className="stat-num">
      {prefixo}
      {atual}
      {sufixo}
    </h3>
  );
}

export default function CardEstatisticas() {
  return (
    <div className="estatisticas container-section" aria-label="Indicadores de atendimento">
      {ITENS.map((item) => (
        <div className="card-estatisticas" key={item.descricao} data-reveal>
          {item.texto ? <h3 className="stat-num">{item.texto}</h3> : <Contador prefixo={item.prefixo} valor={item.valor} sufixo={item.sufixo} />}
          <p>{item.descricao}</p>
        </div>
      ))}
    </div>
  );
}
