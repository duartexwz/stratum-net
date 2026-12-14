import { useState } from "react";
import SectionsPage from "../../layout/Sections";
import CardServicosSection from "../../ui/CardServicosSection/CardServicosSection";
import servicos from "../../../data/servicos.json";
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx";
import CardContatoFooter from "../../ui/CardContatoFooter/CardContatoFooter.jsx";
import {
  faHeadset,
  faServer,
  faGear,
  faWrench,
  faCircleNodes,
  faShieldHalved,
} from "@fortawesome/free-solid-svg-icons";
import "./Servicos.css";

const ICONES = {
  headset: faHeadset,
  roteador: faServer,
  engrenagem: faGear,
  chave: faWrench,
  iot: faCircleNodes,
  escudo: faShieldHalved,
};

export default function SectionServicos() {
  const categorias = ["Todos", ...new Set(servicos.map((servico) => servico.categoria))];
  const [categoriaAtiva, setCategoriaAtiva] = useState("Todos");

  const servicosEmpresa = servicos.filter(
    (servico) => servico.ativo && (categoriaAtiva === "Todos" || servico.categoria === categoriaAtiva)
  );

  return (
    <SectionsPage id="servicos" className="section-servicos">
      <div className="container-servicos">
        <SectionHeader
          numero="01"
          subtitulo="Serviços"
          titulo="Soluções completas em redes e tecnologia"
          descricao="Do diagnóstico ao suporte contínuo, com qualidade técnica e segurança para o seu ambiente."
        />

        <div className="search-badges" role="group" aria-label="Filtrar serviços por categoria" data-reveal>
          {categorias.map((categoria) => (
            <button
              type="button"
              key={categoria}
              className={`filtro ${categoriaAtiva === categoria ? "active-filter" : ""}`}
              aria-pressed={categoriaAtiva === categoria}
              data-cursor={categoria}
              onClick={() => setCategoriaAtiva(categoria)}
            >
              {categoria}
            </button>
          ))}
        </div>

        <div className="cards-servicos">
          {servicosEmpresa.map((servico, index) => (
            <div key={servico.id} data-reveal style={{ "--d": `${index * 70}ms` }}>
              <CardServicosSection
                icone={ICONES[servico.icone] || faHeadset}
                title={servico.titulo}
                descricao={servico.descricao}
                categoria={servico.categoria}
              />
            </div>
          ))}
        </div>

        <CardContatoFooter
          titulo="Não sabe qual escolher?"
          descricao="Conte o seu desafio e receba uma recomendação em até 1 hora."
        />
      </div>
    </SectionsPage>
  );
}
