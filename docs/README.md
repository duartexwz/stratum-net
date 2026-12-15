# Documentação - Stratum Net

Bem-vindo à documentação do projeto **Stratum Net**.

Este repositório contém o site institucional da **Stratum Net**, uma empresa especializada em infraestrutura de redes, Wi-Fi, IoT, suporte técnico, instalação, configuração e manutenção de redes e dispositivos inteligentes para empresas e residências.

O site é uma Landing Page (site de uma única página), totalmente responsiva, acessível e em português do Brasil (pt-BR).

## Índice da documentação

| Documento | Descrição |
|-----------|-----------|
| [VisaoGeral.md](VisaoGeral.md) | Visão geral do produto, público-alvo e funcionalidades |
| [Arquitetura.md](Arquitetura.md) | Arquitetura de software, pilha de tecnologias e fluxo de dados |
| [EstruturaDePastas.md](EstruturaDePastas.md) | Organização de diretórios e arquivos |
| [Instalacao.md](Instalacao.md) | Como rodar o projeto localmente (dev e Docker) |
| [VariaveisAmbiente.md](VariaveisAmbiente.md) | Variáveis de ambiente necessárias (`.env`) |
| [Paginas.md](Paginas.md) | Detalhamento de cada página e seção do site |
| [Componentes.md](Componentes.md) | Catálogo de componentes reutilizáveis (UI e seções) |
| [Hooks.md](Hooks.md) | Custom hooks do React utilizados |
| [Servicos.md](Servicos.md) | Serviços externos integrados (Supabase, EmailJS, GA4) |
| [Dados.md](Dados.md) | Arquivos de dados estáticos (JSON/JS) |
| [DesignSistema.md](DesignSistema.md) | Sistema de design: cores, tipografia, espaçamento, variáveis CSS |
| [Deploy.md](Deploy.md) | Build de produção, Docker e deploy no Vercel |
| [LGPDPrivacidade.md](LGPDPrivacidade.md) | Conformidade LGPD, cookies e política de privacidade |
| [Contribuicao.md](Contribuicao.md) | Como contribuir com o projeto |

## Tecnologias principais

- **React 19** + **Vite 8** — framework e ferramenta de build
- **React Router DOM 7** — navegação SPA por âncoras (`#`)
- **Supabase JS 2.x** — backend como serviço (feedbacks)
- **EmailJS** — envio de e-mails do formulário de contato
- **Google Analytics 4** — estatísticas com consentimento de cookies
- **FontAwesome 7** — ícones
- **CSS puro** — design system com variáveis CSS (`index.css`)
- **Docker** — containerização
- **Vercel** — hospedagem de produção
