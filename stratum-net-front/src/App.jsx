import Navbar from "./components/layout/NavBar/Navbar.jsx"
import HeroPage from "./pages/Hero.jsx";
import { BrowserRouter } from "react-router";


export default function App() {
    return (
        <>
            <BrowserRouter>
                <Navbar />
                <HeroPage />
            </BrowserRouter>
        </>
    )
}