import SectionsPage from "../../layout/Sections";
import SectionHeader from "../../ui/SectionHeader/SectionHeader";
import ComoTrabalhamosCard from "../../ui/ComoTrabalhamosCard/ComoTrabalhamosCard.jsx";


export default function ComoTrablhamos(){
    return (
        <>
            <SectionsPage id="comoTrabalhamos">
                <div className="como-trabalhamos-container">
                    <SectionHeader
                        subtitulo="COMO TRABALHAMOS"
                        titulo="Um processo claro, do primeiro contato ao suporte"
                        descricao="Transparência em cada etapa, sem surpresas no prazo ou no custo"
                    />
                    <div className="container-cards">
                        <div className="container-numeracao">
                            
                        </div>
                        <ComoTrabalhamosCard />
                    </div>
                </div>
            </SectionsPage>
        </>
    )
}