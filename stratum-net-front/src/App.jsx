import Navbar from "./components/layout/NavBar/Navbar.jsx"
import Home from "./pages/Home.jsx";
import PoliticaPrivacidade from "./pages/PoliticaPrivacidade.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";

export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/privacidade" element={<PoliticaPrivacidade />} />
            </Routes>
        </BrowserRouter>
    );
}
