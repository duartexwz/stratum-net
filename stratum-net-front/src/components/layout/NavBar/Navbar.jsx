import { Link } from "react-router";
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
                            <Link to="/home#home" className="nav-item active">Home</Link>
                            <Link to="/home#servicos" className="nav-item">Serviços</Link>
                            <Link to="/home#info" className="nav-item">Como trabalhamos</Link>
                            <Link to="/home#faq" className="nav-item">FAQ</Link>
                            <Link to="/home#feedbacks" className="nav-item">Feedbacks</Link>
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