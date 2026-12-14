import { Link } from "react-router-dom";
import SectionsPage from "../Sections.jsx";
import logo from "../../../assets/LogoMarca.jpg"
import "./Navbar.css"

export default function Navbar() {
    return (
        <>
            <SectionsPage id="navbar">
                <div className="navigation">
                    <div className="logo">
                        <div className="container-logo">
                            <img src={logo} alt="Logo da marca StratumNet" />
                        </div>
                        <h3>Stratum <span id="net">Net</span></h3>
                    </div>
                    <div className="navegacao-links">
                        <ul className="nav-links">
                            <Link to="/#home" className="nav-item active">Home</Link>
                            <Link to="/#servicos" className="nav-item">Serviços</Link>
                            <Link to="/#comoTrabalhamos" className="nav-item">Como trabalhamos</Link>
                            <Link to="/#faq" className="nav-item">FAQ</Link>
                            <Link to="/#feedbacks" className="nav-item">Feedbacks</Link>
                            <Link to="/privacidade" className="nav-item">Política de Privacidade</Link>
                        </ul>
                    </div>
                    <div className="button-contato">
                        <button
                            className="contato"
                            type="button"
                        >
                            Fale conosco
                        </button>
                    </div>
                </div>
            </SectionsPage>
        </>
    )
}