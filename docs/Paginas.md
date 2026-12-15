# Páginas e Seções

O site é uma **Single Page Application** com navegação por âncoras (`#home`, `#servicos`, etc.). Toda a navegação usa `scrollIntoView` com comportamento suave.

## Página Inicial (`src/pages/Home/Home.jsx`)

Renderiza as seções: **Hero**, **Serviços**, **Como Trabalhamos** e **Feedbacks**. Inclui meta tags de SEO via `react-helmet-async` (title, description, Open Graph, Twitter cards) e dispara um `pageview` do Google Analytics via `useAnalytics()`.

URL de produção: `https://stratum-net.vercel.app/`

## Seção Hero (`src/pages/Hero/Hero.jsx`)

ID: `#home`

- Eyebrow: "Infraestrutura de redes e IoT"
- Título principal: "Sua rede estável, segura e conectada"
- Subtítulo com descrição dos serviços
- 2 CTAs: "Solicitar orçamento" (→ #contato) e "Ver serviços" (→ #servicos)
- Lista de confiança (atendimento empresas/residências, resposta em 2h)
- Chips de diferenciais: Wi-Fi cobertura total, CFTV e automação, Monitoramento 24/7
- Lado visual: `CardEstatico` (rede animada) + `LivePanel` (monitoramento simulado)
- Estatísticas animadas: <2h resposta, 100% projetos sob medida, 24/7 monitoramento, 12 meses garantia

## Seção Serviços (`src/components/sections/Servicos/Servicos.jsx`)

ID: `#servicos`

- Cabeçalho numerado (01) com título e descrição
- Filtros por categoria: Todos, Suporte, Infraestrutura, Redes, IoT e Automação, Segurança
- Grid de cards (3 colunas desktop, 2 tablets, 1 mobile)
- Cada card exibe: ícone FontAwesome, categoria (tag), título, descrição e link "Saiba mais"
- Dados vindos de `src/data/servicos.json`
- Rodapé da seção com `CardContatoFooter` (CTA de orçamento)

## Seção Como Trabalhamos (`src/components/sections/ComoTrabalhamos/ComoTrabalhamos.jsx`)

ID: `#comoTrabalhamos`

- Cabeçalho numerado (02)
- **Hub interativo**: 5 chips de etapa posicionados ao redor de um núcleo central ("Stratum Net")
- Etapa atual destacada com status ao vivo (ponto piscando)
- **Rail horizontal**: cards roláveis com as 5 etapas (Diagnóstico, Proposta, Execução, Testes e entrega, Suporte contínuo)
- Controles de navegação (anterior/próxima) e barra de progresso
- **Compromissos**: 3 cards (Garantia de serviço, Documentação completa, Atendimento com SLA)
- Dados das etapas: `src/data/etapas.js`; compromissos: `src/data/compromissos.json`

## Seção Feedbacks (`src/components/sections/Feedbacks/Feedback.jsx`)

ID: `#feedbacks`

- Cabeçalho numerado (03)
- Carrega depoimentos do Supabase via hook `useFeedbacks()`
- Estados de carregamento e erro com botão "Tentar novamente"
- Resumo: avaliação média (ex: 4,8 / 5), número de avaliações, estrelas
- Abas de depoimentos (desktop) com inicial do cliente, nome, cargo/empresa e nota
- Depoimento destaque em destaque com aspas e dados do cliente
- Lista mobile de depoimentos
- Botão "Ver todas as avaliações" / "Ver menos"
- Rodapé com `CardContatoFooter` (CTA "Agende sua visita")

## Seção Perguntas Frequentes (`src/components/sections/Faq/Faq.jsx`)

ID: `#faq`

- Introdução com CTA "Fale com a gente" e link direto ao WhatsApp
- 6 perguntas em formato de acordeão (`<details>`/`<summary>`):
  1. Quanto tempo leva uma instalação de rede?
  2. Vocês atendem chamados de emergência?
  3. Trabalham com quais marcas e equipamentos?
  4. Posso contratar manutenção recorrente?
  5. Configuram câmeras e automação residencial?
  6. Como é feito o orçamento?
- Dados vindos de `src/data/Faq.json`

## Seção Contato (`src/components/sections/Contato/Contato.jsx`)

ID: `#contato`

- Cabeçalho numerado (05)
- Coluna esquerda: dados de contato (WhatsApp ×2, E-mail, Horário) com ícones FontAwesome e links diretos (wa.me / mailto)
- Coluna direita: `FormContato` (formulário de orçamento)
- Dados vindos de `src/data/stratumNet.json`

## Página Política de Privacidade (`src/pages/PoliticasPrivacidade/PoliticaPrivacidade.jsx`)

Página dedicada (não está na navegação principal da SPA, acessível via link no CookieConsent e Navbar).

- Título: "Política de Privacidade e Uso de Dados"
- 9 seções:
  1. Quem somos
  2. Dados que coletamos
  3. Como usamos seus dados
  4. Compartilhamento de dados
  5. Cookies e Google Analytics
  6. Seus direitos (LGPD)
  7. Retenção de dados
  8. Segurança
  9. Contato e Encarregado de Dados
- SEO próprio via `react-helmet-async`
- Sumário de navegação interna

## Componentes UI globais (renderizados em todas as páginas)

| Componente | Localização | Descrição |
|------------|-------------|-----------|
| `Navbar` | `src/components/layout/NavBar/` | Header fixo com logo, navegação, menu mobile e CTA |
| `Preloader` | `src/components/ui/Preloader/` | Tela de carregamento inicial (~1.9s) |
| `Cursor` | `src/components/ui/Cursor/` | Cursor personalizado com rótulo dinâmico |
| `WhatsAppFloat` | `src/components/ui/WhatsAppFloat/` | Botão flutuante de WhatsApp (canto inferior direito) |
| `CookieConsent` | `src/components/ui/CookieConsent/` | Banner de consentimento de cookies (LGPD) |
| `Marquee` | `src/components/ui/Marquee/` | Faixa rolante infinita de serviços |
| `BrandsMarquee` | `src/components/ui/Marquee/` | Faixa rolante de marcas homologadas |
| `Footer` | Embutido em `App.jsx` | Rodapé com marca, serviços, navegação e contatos |
