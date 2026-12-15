# Estrutura de Pastas

## Raiz do repositório

```
stratum-net/
├── .gitignore                 # Ignora .env e node_modules
├── docker-compose.yml         # Orquestração do container frontend (porta 8003:5173)
├── package-lock.json          # (raiz)
└── stratum-net-front/         # Aplicação frontend (React + Vite)
```

## Frontend (`stratum-net-front/`)

```
stratum-net-front/
├── .env                       # Variáveis de ambiente (NÃO versionado)
├── .gitignore
├── Dockerfile                 # Node 22 Alpine, porta 5173, npm run dev
├── package.json               # Dependências e scripts
├── package-lock.json
├── vite.config.js             # Configuração Vite (React + React Compiler + rolldown)
├── README.md                  # Template padrão do Vite
├── StratumNet_Prototipo_Landing.pdf
├── public/                    # Arquivos estáticos (copiados para dist/)
│   ├── site.webmanifest       # PWA manifest
│   ├── favicon.svg
│   ├── apple-touch-icon.svg
│   ├── icon-16x16.svg ... icon-512x512.svg
│   └── LogoMarca.svg
├── dist/                      # Build de produção (gerado pelo `npm run build`)
├── node_modules/              # Dependências instaladas (NÃO versionado)
└── src/                       # Código-fonte
    ├── main.jsx               # Ponto de entrada (React DOM root)
    ├── App.jsx                # Componente raiz (orquestra todas as seções)
    ├── App.css                # (vazio)
    └── index.css              # Estilos globais + design system (variáveis CSS)
```

### `src/lib/` — Clientes e utilitários de integração

| Arquivo | Finalidade |
|---------|------------|
| `supabase.js` | Cria e exporta o cliente Supabase (`createClient`) usando `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY`. |
| `analytics.js` | Integração com Google Analytics 4: `pageview()`, `event()`, verificação de consentimento e carregamento condicional do `gtag.js`. |

### `src/hooks/` — Custom hooks do React

| Arquivo | Exporta | Finalidade |
|---------|---------|------------|
| `useReveal.js` | `useReveal` | Observa elementos `[data-reveal]` com `IntersectionObserver` e adiciona classe `.in` ao entrar na viewport. |
| `useAnalytics.js` | `useAnalytics` | Dispara um `pageview` do GA4 ao montar o componente (usado nas páginas). |
| `useSupabaseServices.js` | `useFeedbacks` | Gerencia estado de feedbacks: carrega, adiciona, loading e erro via Supabase. |

### `src/services/` — Camada de serviço externa

| Arquivo | Finalidade |
|---------|------------|
| `supabaseServices.js` | `buscarDados()` lê a tabela `feedbacks`; `criarFeedback()` insere um novo depoimento. |

### `src/utils/` — Utilitários puros

| Arquivo | Exporta | Finalidade |
|---------|---------|------------|
| `mascaras.js` | `mascaraTelefone`, `mascaraNome` | Formatação de telefone brasileiro e capitalização de nomes com preposições. |

### `src/data/` — Dados estáticos

| Arquivo | Conteúdo |
|---------|----------|
| `stratumNet.json` | Contatos (WhatsApp, e-mail, horário), lista simples de serviços e configuração do formulário (títulos, mensagens, LGPD). |
| `servicos.json` | Lista detalhada de 6 serviços com id, título, categoria, ativo, ícone, descrição e link. |
| `Faq.json` | 6 perguntas e respostas frequentes. |
| `etapas.js` | 5 etapas do processo de trabalho (título, descrição, prazo). |
| `compromissos.json` | 3 compromissos da empresa (garantia, documentação, SLA). |

### `src/pages/` — Páginas

| Página | Finalidade |
|--------|------------|
| `Home/Home.jsx` | Página inicial (Hero, Serviços, Como Trabalhamos, Feedbacks) com SEO via `react-helmet-async`. |
| `Hero/Hero.jsx` | Seção Hero com título, subtítulo, CTAs, chips de diferenciais, visual de rede e estatísticas. |
| `PoliticasPrivacidade/PoliticaPrivacidade.jsx` | Página de política de privacidade LGPD (9 seções). |

### `src/components/layout/` — Layout

| Componente | Finalidade |
|------------|------------|
| `NavBar/Navbar.jsx` + `Navbar.css` | Header fixo, navegação principal, menu mobile, CTA "Fale conosco", destaque ativo por scroll. |
| `Sections.jsx` | Componente wrapper que renderiza `<section id={id}>` com container centralizado. |

### `src/components/sections/` — Seções da página principal

| Seção | ID | Finalidade |
|-------|----|------------|
| `Servicos/Servicos.jsx` | `#servicos` | Catálogo de serviços com filtros por categoria. |
| `Contato/Contato.jsx` | `#contato` | Dados de contato + formulário de orçamento. |
| `ComoTrabalhamos/ComoTrabalhamos.jsx` | `#comoTrabalhamos` | 5 etapas com hub interativo e rail de cards. |
| `Feedbacks/Feedback.jsx` | `#feedbacks` | Depoimentos do Supabase com média de estrelas. |
| `Faq/Faq.jsx` | `#faq` | Perguntas frequentes em acordeão. |

### `src/components/ui/` — Componentes de interface reutilizáveis

| Componente | Finalidade |
|------------|------------|
| `CardEstatisticas` | Estatísticas animadas (tempo de resposta, projetos, 24/7, garantia). |
| `CardServicosSection` | Card individual de serviço com ícone, categoria e link. |
| `CardEstatico` | Visualização animada de rede (nós, linhas, fluxo de dados). |
| `CardContatoFooter` | Banner de CTA para solicitar orçamento. |
| `ComoTrabalhamosCard` | Card de etapa do processo (usado no rail). |
| `CookieConsent` | Banner de consentimento de cookies (LGPD). |
| `Cursor` | Cursor personalizado com rótulo dinâmico. |
| `FormContato` | Formulário de orçamento com validação e máscaras. |
| `LivePanel` | Painel simulado de monitoramento de rede ao vivo. |
| `Marquee` + `BrandsMarquee` | Faixas rolantes infinita de serviços e marcas. |
| `Preloader` | Tela de carregamento inicial. |
| `SectionHeader` | Cabeçalho padronizado de seção (número, subtítulo, título, descrição). |
| `WhatsAppFloat` | Botão flutuante do WhatsApp. |

### `src/assets/`

| Arquivo | Finalidade |
|---------|------------|
| `LogoMarca.jpg` | Logo da marca usada no preloader, navbar e rodapé. |
