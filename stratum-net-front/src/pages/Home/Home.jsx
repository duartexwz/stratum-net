import HeroPage from "./Hero.jsx";
import SectionServicos from "../../components/sections/Servicos/Servicos.jsx";
import ComoTrabalhamos from "../components/sections/ComoTrabalhamos/ComoTrablhamos.jsx";
import Feedback from "../../components/sections/Feedbacks/Feedback.jsx";
import { useAnalytics } from "../../hooks/useAnalytics.js";

export default function Home() {
    // Rastreia pageview do Google Analytics na home
    useAnalytics();

    return (
        <>
            <HeroPage />
            <SectionServicos />
            <ComoTrabalhamos />
            <Feedback />
        </>
    );
}
