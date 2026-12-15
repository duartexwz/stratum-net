import { Helmet } from "react-helmet-async";
import HeroPage from "./Hero.jsx";
import SectionServicos from "../../components/sections/Servicos/Servicos.jsx";
import ComoTrabalhamos from "../components/ComoTrabalhamos/ComoTrablhamos.jsx";
import Feedback from "../../components/sections/Feedbacks/Feedback.jsx";
import { useAnalytics } from "../../hooks/useAnalytics.js";

export default function Home() {
    useAnalytics();

    return (
      <>
        <Helmet>
          <title>Stratum Net - Soluções em Redes, Wi-Fi e Suporte Técnico</title>
          <meta name="description" content="Stratum Net fornece infraestrutura de redes, instalação de Wi-Fi, suporte técnico especializado e soluções IoT para empresas e residências. Orçamento e consultoria." />
          <meta property="og:type" content="website" />
          <meta property="og:title" content="Stratum Net - Soluções em Redes, Wi-Fi e Suporte Técnico" />
          <meta property="og:description" content="Stratum Net fornece infraestrutura de redes, instalação de Wi-Fi, suporte técnico especializado e soluções IoT para empresas e residências." />
          <meta property="og:url" content="https://stratum-net.vercel.app/" />
          <meta property="og:image" content="/og-image.jpg" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Stratum Net - Soluções em Redes, Wi-Fi e Suporte Técnico" />
          <meta name="twitter:description" content="Stratum Net fornece infraestrutura de redes, instalação de Wi-Fi, suporte técnico especializado e soluções IoT para empresas e residências." />
          <meta name="twitter:image" content="/og-image.jpg" />
        </Helmet>

        <HeroPage />
        <SectionServicos />
        <ComoTrabalhamos />
        <Feedback />
      </>
    );
}