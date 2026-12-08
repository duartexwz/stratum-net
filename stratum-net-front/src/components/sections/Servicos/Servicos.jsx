import SectionsPage from "../../layout/Sections";
import CardServicosSection from "../../ui/CardServicosSection/CardServicosSection";

export default function SectionServicos(){
    return (
        <>
            <SectionsPage id="servicos" >
                <div className="container-servicos">
                    <CardServicosSection 
                        subtitle="Teste"

                    />
                </div>
            </SectionsPage>
        </>
    )
}