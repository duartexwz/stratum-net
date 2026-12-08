import SectionsPage from "../../layout/Sections";
import CardServicosSection from "../../ui/CardServicosSection/CardServicosSection";
import servicos from "../../../data/servicos.json";
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx"
import CardContatoFooter from "../../ui/CardContatoFooter/CardContatoFooter.jsx";
import { useState } from "react";
import {
    faHeadset,
    faServer,
    faGear,
    faWrench,
    faCircleNodes,
    faShieldHalved
} from "@fortawesome/free-solid-svg-icons";
import "./Servicos.css"

export default function SectionServicos() {

    const iconesMap = {
        headset: faHeadset,
        roteador: faServer,
        engrenagem: faGear,
        chave: faWrench,
        iot: faCircleNodes,
        escudo: faShieldHalved,
    }

    const categoriaServicos = ["Todos", ...new Set(servicos.map((servico) => servico.categoria))]
    const [categorias, setCategoriasAtiva] = useState("Todos");

    const servicosEmpresa = servicos
        .filter((servico) => servico.ativo === true)
        .filter((servico) => servico.categoria === categorias || categorias === "Todos")

    return (
        <>
            <SectionsPage id="servicos" >
                <div className="container-servicos">
                    <SectionHeader
                        subtitulo="SERVIÇOS"
                        titulo="Soluções completas em redes e tecnologia"
                        descricao="Do diagnóstico ao suporte contínuo, com qualidade técnica e segurança."
                    />
                    <div className="search-badges">
                        {categoriaServicos.map((categoriaProjeto) => (
                            <span
                                key={categoriaProjeto}
                                className={`filtro ${categorias === categoriaProjeto ? "active-filter" : ""}`}
                                onClick={() => setCategoriasAtiva(categorias === categoriaProjeto ? "Todos" : categoriaProjeto)}
                            >
                                {categoriaProjeto}
                            </span>
                        ))}
                    </div>
                    <div className="cards-servicos">
                        {servicosEmpresa.map((servico) => (
                            <CardServicosSection
                                key={servico.id}
                                icone={iconesMap[servico.icone] || faHeadset}
                                title={servico.titulo}
                                descricao={servico.descricao}
                            />
                        ))}
                    </div>
                    <CardContatoFooter
                        titulo="Não sabe qual escolher?"
                        descricao="Resposta em até 1 hora."
                    />
                </div>
            </SectionsPage>
        </>
    )
}