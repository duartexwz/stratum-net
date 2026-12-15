import { Helmet } from "react-helmet-async";
import SectionsPage from "../../components/layout/Sections";
import { useAnalytics } from "../../hooks/useAnalytics";
import "./PoliticaPrivacidade.css";

export default function PoliticaPrivacidade() {
    useAnalytics();

    return (
      <>
        <Helmet>
          <title>Política de Privacidade - Stratum Net</title>
          <meta name="description" content="Conheça a Política de Privacidade e LGPD da Stratum Net. Como coletamos, usamos e protegemos seus dados pessoais conforme a Lei Geral de Proteção de Dados." />
          <meta property="og:type" content="webpage" />
          <meta property="og:title" content="Política de Privacidade - Stratum Net" />
          <meta property="og:description" content="Conheça a Política de Privacidade e LGPD da Stratum Net. Como coletamos, usamos e protegemos seus dados pessoais conforme a Lei Geral de Proteção de Dados." />
          <meta property="og:url" content="https://stratum-net.vercel.app/privacidade" />
          <meta property="og:locale" content="pt_BR" />
          <meta name="twitter:card" content="summary" />
          <meta name="twitter:title" content="Política de Privacidade - Stratum Net" />
          <meta name="twitter:description" content="Conheça a Política de Privacidade e LGPD da Stratum Net. Como coletamos, usamos e protegemos seus dados pessoais conforme a Lei Geral de Proteção de Dados." />
        </Helmet>

        <SectionsPage id="privacidade">
          <div className="privacidade-container">
            <header className="privacidade-header">
              <div className="badge">POLÍTICA DE PRIVACIDADE</div>
              <h1>Política de Privacidade e Uso de Dados</h1>
              <p className="resumo">
                  Esta página explica quais dados coletamos, como os usamos,
                  com quem os compartilhamos e quais são seus direitos, de
                  acordo com a Lei Geral de Proteção de Dados (LGPD).
              </p>
              <p className="atualizacao">
                  Última atualização: <span id="data-atualizacao"></span>
              </p>
            </header>

            <nav className="privacidade-sumario">
              <h2 className="visualmente-oculto">Sumário</h2>
              <ul>
                  <li><a href="#quem-somos">Quem somos</a></li>
                  <li><a href="#dados-coletados">Dados que coletamos</a></li>
                  <li><a href="#uso-dos-dados">Como usamos seus dados</a></li>
                  <li><a href="#compartilhamento">Compartilhamento de dados</a></li>
                  <li><a href="#cookies-analytics">Cookies e Google Analytics</a></li>
                  <li><a href="#direitos">Seus direitos (LGPD)</a></li>
                  <li><a href="#retencao">Retenção de dados</a></li>
                  <li><a href="#seguranca">Segurança</a></li>
                  <li><a href="#contato">Contato e Encarregado</a></li>
              </ul>
            </nav>

            <main className="privacidade-conteudo">
              <section id="quem-somos" className="privacidade-section">
                  <h2>1. Quem somos</h2>
                  <p>
                      O site <strong>StratumNet</strong> é operado pela empresa StratumNet,
                      especializada em infraestrutura de redes, IoT, suporte, instalação,
                      configuração e manutenção de redes e dispositivos inteligentes para
                      empresas e residências.
                  </p>
                  <p>
                      Este documento se aplica a todos os dados coletados por meio deste site,
                      formulários de contato, orçamentos e interações com nossos canais de
                      atendimento.
                  </p>
              </section>

              <section id="dados-coletados" className="privacidade-section">
                  <h2>2. Dados que coletamos</h2>
                  <p>Coletamos apenas os dados necessários para prestar nossos serviços e
                      melhorar sua experiência:</p>
                  <ul>
                      <li><strong>Dados de identificação:</strong> nome, e-mail, telefone,
                          empresa, cargo e endereço, preenchidos por você em formulários de
                          contato, orçamento ou agenda de visita.</li>
                      <li><strong>Dados de navegação:</strong> endereço IP, tipo de navegador,
                          páginas visitadas, tempo de permanência e dispositivo utilizado,
                          coletados automaticamente por meio de cookies e do Google Analytics
                          (veja a seção 6).</li>
                      <li><strong>Dados de comunicação:</strong> mensagens enviadas por
                          WhatsApp, e-mail ou telefone, incluindo o conteúdo da conversa e
                          histórico de atendimento.</li>
                  </ul>
                  <p className="destaque">
                      Não coletamos dados sensíveis (saúde, origem étnica, crenças, dados
                      biométricos, etc.) nem dados de crianças menores de 18 anos sem o
                      consentimento dos responsáveis legais.
                  </p>
              </section>

              <section id="uso-dos-dados" className="privacidade-section">
                  <h2>3. Como usamos seus dados</h2>
                  <p>Usamos seus dados para as seguintes finalidades:</p>
                  <ul>
                      <li>Responder ao seu contato e enviar orçamentos e propostas;</li>
                      <li>Agendar visitas técnicas e prestar suporte e manutenção;</li>
                      <li>Executar contratos de instalação, configuração e monitoramento de redes;</li>
                      <li>Enviar comunicados sobre serviços, atualizações e manutenções (somente com seu consentimento);</li>
                      <li>Melhorar o site, analisar o tráfego e entender o interesse dos visitantes (estatísticas anonimizadas);</li>
                      <li>Cumprir obrigações legais e regulatórias.</li>
                  </ul>
                  <p>
                      Seus dados <strong>não são vendidos</strong> a terceiros e são usados
                      exclusivamente para as finalidades informadas nesta política.
                  </p>
              </section>

              <section id="compartilhamento" className="privacidade-section">
                  <h2>4. Compartilhamento de dados</h2>
                  <p>Seus dados podem ser compartilhados com:</p>
                  <ul>
                      <li><strong>Prestadores de serviço:</strong> plataformas de hospedagem,
                          envio de e-mails, ferramentas de atendimento (ex.: Supabase) e
                          analítica (Google Analytics), estritamente para operar o site e os
                          serviços.</li>
                      <li><strong>Autoridades:</strong> quando exigido por lei, ordem judicial
                          ou órgão regulador.</li>
                  </ul>
                  <p>
                      Todo compartilhamento é feito com contratos que garantem a confidencialidade
                      e a segurança dos seus dados, em conformidade com a LGPD.
                  </p>
              </section>

              <section id="cookies-analytics" className="privacidade-section">
                  <h2>5. Cookies e Google Analytics</h2>
                  <p>
                      Utilizamos cookies para garantir o funcionamento do site e coletar
                      estatísticas anonimizadas de uso. O Google Analytics (GA4) é utilizado
                      para medir o tráfego e o comportamento de navegação, sempre com IPs
                      anonimizados e sem identificar você pessoalmente.
                  </p>
                  <ul>
                      <li><strong>Cookies essenciais:</strong> necessários para o site funcionar
                          (sessão, segurança). Não podem ser desativados.</li>
                      <li><strong>Cookies analíticos (Google Analytics):</strong> coletam dados
                          anonimizados sobre páginas visitadas, tempo de permanência e dispositivo,
                          usados apenas para melhorar o site.</li>
                  </ul>
                  <p>
                      Você pode desativar ou excluir cookies a qualquer momento pelas
                      configurações do seu navegador. Desativar cookies analíticos não impede
                      o uso do site, mas limita nossa capacidade de melhorar a experiência.
                  </p>
                  <div className="aviso-analytics">
                      <strong>Google Analytics 4:</strong> Este site utiliza o Google Analytics,
                      um serviço da Google Ireland Limited. Os dados coletados são tratados
                      conforme os termos do Google e desta política. O ID de medição utilizado
                      está configurado nas variáveis de ambiente do site (VITE_GA_MEASUREMENT_ID).
                  </div>
              </section>

              <section id="direitos" className="privacidade-section">
                  <h2>6. Seus direitos (LGPD)</h2>
                  <p>
                      Conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode,
                      a qualquer momento e gratuitamente:
                  </p>
                  <ul>
                      <li>Confirmar a existência de tratamento de seus dados;</li>
                      <li>Acessar seus dados pessoais;</li>
                      <li>Solicitar a correção de dados incompletos, inexatos ou desatualizados;</li>
                      <li>Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos;</li>
                      <li>Solicitar a portabilidade de seus dados a outro fornecedor;</li>
                      <li>Revogar o consentimento, quando o tratamento for baseado nele;</li>
                      <li>Obter informações sobre entidades com as quais seus dados foram compartilhados.</li>
                  </ul>
                  <p>
                      Para exercer esses direitos, entre em contato pelo e-mail ou telefone
                      informados na seção 8. Responderemos em até 15 dias.
                  </p>
              </section>

              <section id="retencao" className="privacidade-section">
                  <h2>7. Retenção de dados</h2>
                  <p>Seus dados são mantidos apenas pelo período necessário para cumprir as
                      finalidades para as quais foram coletados, incluindo obrigações legais,
                      fiscais e contratuais. Após esse período, os dados são eliminados ou
                      anonimizados.</p>
              </section>

              <section id="seguranca" className="privacidade-section">
                  <h2>8. Segurança</h2>
                  <p>
                      Adotamos medidas técnicas e administrativas para proteger seus dados
                      contra acessos não autorizados, perda, alteração ou divulgação, incluindo
                      criptografia em trânsito (HTTPS), controle de acesso e monitoramento de
                      infraestrutura de rede.
                  </p>
                  <p>
                      Nenhuma transmissão pela internet é 100% segura. Embora nos empenhemos
                      em proteger seus dados, não podemos garantir a segurança absoluta de
                      informações transmitidas online.
                  </p>
              </section>

              <section id="contato" className="privacidade-section">
                  <h2>9. Contato e Encarregado de Dados</h2>
                  <p>
                      Para dúvidas, solicitações de direitos ou reclamações sobre esta política,
                      entre em contato com o Encarregado de Dados (DPO) da StratumNet:
                  </p>
                  <ul>
                      <li><strong>E-mail:</strong> privacidade@stratumnet.com.br</li>
                      <li><strong>Telefone/WhatsApp:</strong> (11) 9000-0000</li>
                      <li><strong>Endereço:</strong> StratumNet - Infraestrutura de Redes e IoT, São Paulo, SP</li>
                  </ul>
                  <p>
                      Caso não esteja satisfeito com nossa resposta, você pode registrar uma
                      reclamação junto à Autoridade Nacional de Proteção de Dados (ANPD).
                  </p>
              </section>
            </main>

            <footer className="privacidade-footer">
                <p>
                    Ao continuar usando este site, você concorda com o tratamento de seus dados
                    conforme descrito nesta Política de Privacidade.
                </p>
                <p className="links">
                    <a href="/">Voltar à página inicial</a>
                </p>
            </footer>
          </div>
        </SectionsPage>
      </>
    );
}