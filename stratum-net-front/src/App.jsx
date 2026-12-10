import Navbar from "./components/layout/NavBar/Navbar.jsx"
import HeroPage from "./pages/Hero.jsx";
import { BrowserRouter } from "react-router";
import SectionServicos from "./components/sections/Servicos/Servicos.jsx";
import ComoTrabalhamos from "./components/sections/ComoTrabalhamos/ComoTrablhamos.jsx";
import Feedback from "./components/sections/Feedbacks/Feedback.jsx"
import Faq from "./components/sections/Faq/Faq.jsx";
import Contato from "./components/sections/Contato/Contato.jsx";

export default function App() {
    return (
        <>
            <BrowserRouter>
                <Navbar />
                <HeroPage />
                <SectionServicos />
                <ComoTrabalhamos />
                <Feedback />
                <Faq />
                <Contato />
            </BrowserRouter>
        </>
    )
}