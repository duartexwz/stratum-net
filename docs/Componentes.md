# Componentes

Catálogo de componentes reutilizáveis do projeto, divididos em **UI** (átomos/moléculas) e **Seções** (organismos da página principal).

## Layout

### Navbar (`src/components/layout/NavBar/Navbar.jsx`)
- Header fixo superior com logo "Stratum Net"
- Navegação principal com destaque ativo baseado na posição de scroll
- Botão CTA "Fale conosco" → #contato
- Menu mobile (overlay com clip-path circular)
- Suporte a cursor personalizado (`data-cursor`)

### Sections (`src/components/layout/Sections.jsx`)
- Componente wrapper genérico: `<section id={id}><div class="container-section">{children}</div></section>`
- Usado por todas as seções da página para manter consistência de ID e container

## Seções da página principal

### Hero (`src/pages/Hero/Hero.jsx`)
- Apresentação principal da empresa
- CTAs, chips de diferenciais, lista de confiança
- Visual de rede (`CardEstatico`) + painel ao vivo (`LivePanel`)
- Estatísticas animadas (`CardEstatisticas`)

### Servicos (`src/components/sections/Servicos/Servicos.jsx`)
- Catálogo de serviços com filtro por categoria
- Cards via `CardServicosSection`
- CTA de rodapé via `CardContatoFooter`

### ComoTrabalhamos (`src/components/sections/ComoTrabalhamos/ComoTrabalhamos.jsx`)
- Fluxo de 5 etapas com hub interativo
- Rail horizontal de cards (`ComoTrabalhamosCard`)
- Compromissos da empresa

### Feedback (`src/components/sections/Feedbacks/Feedback.jsx`)
- Depoimentos de clientes do Supabase
- Avaliação média, estrelas, abas de depoimento
- Estados de carregamento/erro/vazio

### Faq (`src/components/sections/Faq/Faq.jsx`)
- 6 perguntas em acordeão (`<details>`)
- CTAs para contato e WhatsApp

### Contato (`src/components/sections/Contato/Contato.jsx`)
- Dados de contato (WhatsApp, e-mail, horário)
- Formulário de orçamento (`FormContato`)

## Componentes de UI

### CardEstatisticas
- Estatísticas animadas com contador numérico (IntersectionObserver)
- Itens: tempo de resposta (<2h), projetos sob medida (100%), monitoramento 24/7, garantia (12 meses)

### CardServicosSection
- Card individual de serviço: ícone, tag de categoria, título, descrição, link "Saiba mais"

### CardEstatico
- Visualização animada de infraestrutura de rede
- Núcleo central "S", linhas de conexão, fluxo de dados animado, 6 nós (Wi-Fi, Segurança, Conectividade, Monitoramento, Infraestrutura, Suporte)

### CardContatoFooter
- Banner de CTA com título, descrição e botão "Solicitar orçamento" → #contato

### ComoTrabalhamosCard
- Card de etapa do processo (usado no rail de ComoTrabalhamos)
- Ícone SVG, número da etapa, título, descrição, prazo

### CookieConsent
- Banner de consentimento de cookies LGPD
- Opções: Aceitar / Recusar analytics
- Salva escolha em `localStorage` (chave: `stratum_net_cookie_consent`)
- Links para Política de Privacidade e Termos de Uso

### Cursor
- Cursor personalizado (ponto + anel) apenas em dispositivos com ponteiro fino (desktop)
- Rótulo dinâmico a partir do atributo `data-cursor` dos elementos alvo

### FormContato
- Formulário de orçamento com 5 campos: nome, telefone, e-mail, serviço, mensagem
- Validação cliente-side (nome completo, telefone DDD/celular/fixo, e-mail, serviço obrigatório)
- Máscaras: `mascaraTelefone` e `mascaraNome`
- Envio via EmailJS (`fetch`)
- Estados: sucesso, erro, enviando
- Aviso LGPD no rodapé do formulário

### LivePanel
- Painel simulado de monitoramento de rede ao vivo
- KPIs: dispositivos online, latência média, uptime do mês
- Feed de eventos com tipos: ok, info, aviso
- Atualização a cada 3 segundos (simulação ilustrativa)

### Marquee / BrandsMarquee
- Faixas rolantes infinitas (animação CSS)
- `Marquee`: palavras de serviços (Suporte técnico, Instalação de redes, etc.)
- `BrandsMarquee`: marcas homologadas (Ubiquiti UniFi, MikroTik, Intelbras, TP-Link Omada, Cisco, Furukawa, CommScope)

### Preloader
- Tela de carregamento inicial (~1.9s ou até o `window.load`)
- Logo da marca, palavra "Stratum Net" animada, barra de progresso

### SectionHeader
- Cabeçalho padronizado de seção: número (opcional), subtítulo, título (`<h2>`), descrição (`<p>`)
- Animação de reveal ao entrar na viewport

### WhatsAppFloat
- Botão flutuante fixo (canto inferior direito)
- Link direto para WhatsApp (wa.me)

## Páginas

### Home (`src/pages/Home/Home.jsx`)
- Página inicial: Hero + Serviços + Como Trabalhamos + Feedbacks
- SEO via `react-helmet-async`

### Hero (`src/pages/Hero/Hero.jsx`)
- Seção Hero (mesma descrição acima)

### PoliticaPrivacidade (`src/pages/PoliticasPrivacidade/PoliticaPrivacidade.jsx`)
- Página de política de privacidade LGPD (9 seções)
