# Arquitetura

## Visão geral de alto nível

O Stratum Net é uma **Single Page Application (SPA)** renderizada no lado do cliente. Não há servidor próprio: a aplicação é estática e consome serviços externos (Supabase e EmailJS) via API.

```
+---------------------+      HTTPS      +--------------------------+
|  Navegador do Usuário | <==========> |  Supabase (BaaS)         |
|  (React + Vite)       |               |  - Tabela: feedbacks     |
+---------------------+      HTTPS      +--------------------------+
         |
         | HTTPS
         v
+---------------------+
|  EmailJS API        |
|  - Envio de e-mails |
+---------------------+
```

## Pilha de tecnologias

| Camada | Tecnologia | Versão | Finalidade |
|--------|------------|--------|------------|
| Linguagem | JavaScript (ESM) | — | Código da aplicação |
| Framework | React | 19.x | Interface de usuário |
| Build tool | Vite | 8.x | Servidor de dev, build e otimização |
| Roteamento | React Router DOM | 7.x | Navegação SPA por âncoras `#` |
| Estilização | CSS (arquivos por componente + `index.css`) | — | Design system com variáveis CSS |
| Ícones | FontAwesome | 7.x | Ícones sólidos |
| Backend/BaaS | Supabase JS Client | 2.x | Leitura/escrita de feedbacks |
| E-mail | EmailJS (via `fetch`) | — | Envio de formulário de contato |
| Analytics | Google Analytics 4 (`gtag.js`) | — | Estatísticas de navegação |
| Containerização | Docker + Docker Compose | — | Build e execução isolada |
| Hospedagem | Vercel | — | Produção e CDN |

## Estrutura da aplicação

O ponto de entrada é `src/main.jsx`, que renderiza `<App />` dentro de `<StrictMode>` junto com `<CookieConsent />`.

O `App.jsx` é o componente raiz e orquestra todas as seções da página única:

```
App
├── Preloader              (tela de carregamento inicial)
├── Cursor                 (cursor personalizado)
├── Navbar                 (header fixo com navegação)
├── main                   (conteúdo principal)
│   ├── HeroPage           (#home)
│   ├── Marquee            (faixa de serviços)
│   ├── SectionServicos    (#servicos)
│   ├── BrandsMarquee      (faixa de marcas)
│   ├── ComoTrabalhamos    (#comoTrabalhamos)
│   ├── Feedback           (#feedbacks)
│   ├── Faq                (#faq)
│   └── Contato            (#contato)
├── WhatsAppFloat          (botão flutuante)
└── footer                 (rodapé com links e contatos)
```

## Fluxo de dados

1. **Dados estáticos**: servicos.json, Faq.json, etapas.js, compromissos.json, stratumNet.json são importados diretamente nos componentes.
2. **Feedbacks**: carregados e gravados no Supabase via `supabaseServices.js` + hook `useFeedbacks()`.
3. **Contato**: o formulário envia dados via `fetch` para a API do EmailJS (variáveis `VITE_EMAIL_SERVICE_ID`, `VITE_EMAIL_TEMPLATE_ID`, `VITE_EMAIL_PUBLIC_KEY`, `VITE_WEBHOOK_CONTATO_URL`).
4. **Analytics**: pageviews são enviados ao GA4 apenas após consentimento de cookies (`CookieConsent`) e se `VITE_GA_MEASUREMENT_ID` estiver configurado.

## Estado

A aplicação usa estado local do React (`useState`, `useEffect`, `useCallback`, `useRef`). Não há gerenciador de estado global (Redux, Zustand, Context) — cada componente gerencia seu próprio estado.
