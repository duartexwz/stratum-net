# Visão Geral

## Produto

O **Stratum Net** é o site institucional da empresa Stratum Net, focada em soluções de conectividade e tecnologia para empresas e residências em todo o Brasil.

### Principais áreas de atuação

| Área | Descrição |
|------|-----------|
| **Infraestrutura de Redes** | Cabeamento estruturado, racks, access points, Wi-Fi com cobertura planejada. |
| **Suporte Técnico** | Atendimento remoto e presencial para falhas de conexão, lentidão e quedas. |
| **Consultoria / Projeto** | Avaliação técnica, dimensionamento de rede e propostas detalhadas. |
| **CFTV e Automação** | Câmeras IP, DVRs, NVRs, fechaduras eletrônicas, sensores e automação residencial. |
| **Monitoramento e Segurança** | Alertas, backup de configurações e boas práticas de proteção de rede. |

## Funcionalidades do site

| Funcionalidade | Descrição |
|----------------|-----------|
| **Página inicial (Hero)** | Apresentação da empresa com CTAs de orçamento e serviços, chips de diferenciais, estatísticas animadas e painel ilustrativo de monitoramento ao vivo. |
| **Serviços** | Catálogo de serviços com filtros por categoria (Suporte, Infraestrutura, Redes, IoT e Automação, Segurança). Cada serviço tem título, descrição, categoria e ícone. |
| **Como trabalhamos** | Fluxo de 5 etapas (Diagnóstico, Proposta, Execução, Testes e entrega, Suporte contínuo) com hub interativo, rail de cards e compromissos da empresa. |
| **Feedbacks** | Depoimentos de clientes carregados do Supabase, com avaliação média, estrelas, navegação por abas e lista mobile. |
| **Perguntas frequentes (FAQ)** | 6 perguntas comuns sobre prazos, marcas, manutenção, CFTV e orçamento, em formato de acordeão (`<details>`). |
| **Contato** | Dados de contato (WhatsApp, e-mail, horário) e formulário de orçamento com validação, máscaras de telefone/nome e envio via EmailJS. |
| **Política de Privacidade** | Página dedicada conforme a LGPD (Lei nº 13.709/2018), com seções sobre dados coletados, uso, compartilhamento, cookies, direitos do titular e segurança. |

## Diferenciais visuais e de UX

- **Preloader** animado com a marca Stratum Net.
- **Cursor personalizado** com rótulo dinâmico em elementos interativos (`data-cursor`).
- **Reveal on scroll** (animação de entrada ao aparecer na viewport) via `IntersectionObserver`.
- **Marquee** horizontal de serviços e de marcas homologadas (Ubiquiti, MikroTik, Intelbras, etc.).
- **Painel ao vivo (LivePanel)** ilustrativo de monitoramento de rede com KPIs simulados.
- **Visualização de rede (CardEstatico)** com nós animados e fluxo de dados.
- **Botão flutuante do WhatsApp** para contato rápido.
- **Design responsivo** com breakpoints em 900px, 920px, 980px, 860px, 620px e 560px.
- **Acessibilidade**: link "Pular para o conteúdo", foco visível, `aria-label`, `role`, `skip-link`, suporte a `prefers-reduced-motion`.
