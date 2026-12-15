# Sistema de Design

Todas as variáveis de design estão definidas em `src/index.css` dentro do seletor `:root`. Não há uso de CSS-in-JS ou frameworks de utilitários (Tailwind, etc.).

## Cores — Paleta Verde (Marca Stratum Net)

### Tons de verde base

| Variável | Valor | Uso |
|----------|-------|-----|
| `--sn-green-950` | `#04261a` | Fundo escuro, texto principal |
| `--sn-green-900` | `#064e3b` | Fundos escuros secundários |
| `--sn-green-800` | `#065f46` | Hover de botões primários |
| `--sn-green-700` | `#047857` | Cor primária (`--color-primary`) |
| `--sn-green-600` | `#059669` | Cor da marca (`--brand`) |
| `--sn-green-500` | `#10b981` | Cor brilhante da marca (`--brand-bright`) |
| `--sn-green-400` | `#34d399` | Destaque, glow (`--mint`) |
| `--sn-green-200` | `#a7f3d0` | Verde claro, bordas suaves |
| `--sn-green-100` | `#d1fae5` | Fundo muito claro |
| `--sn-green-50` | `#ecfdf5` | Fundo alternativo claro |

### Neutros

| Variável | Valor |
|----------|-------|
| `--sn-white` | `#ffffff` |
| `--sn-gray-50` | `#f6faf7` |
| `--sn-gray-100` | `#eef6f1` |
| `--sn-gray-200` | `#dcebe2` |
| `--sn-gray-300` | `#b9d9c8` |
| `--sn-gray-500` | `#6d8679` |
| `--sn-gray-700` | `#3d5a4b` |
| `--sn-gray-900` | `#0b2418` |

### Feedback (semântico)

| Variável | Valor | Uso |
|----------|-------|-----|
| `--sn-success` | `#16a34a` | Sucesso |
| `--sn-warning` | `#d97706` | Aviso |
| `--sn-danger` | `#e11d48` | Erro |
| `--sn-info` | `#0284c7` | Informação |

### Cores derivadas (usadas no CSS)

| Variável | Valor | Descrição |
|----------|-------|-----------|
| `--brand` | `var(--sn-green-600)` | Cor principal da marca |
| `--brand-strong` | `var(--sn-green-700)` | Verde forte |
| `--brand-bright` | `var(--sn-green-500)` | Verde brilhante (destaque, ícones) |
| `--mint` | `var(--sn-green-400)` | Menta (glow, chips, elementos visuais) |
| `--mint-soft` | `var(--sn-green-200)` | Menta suave |
| `--ink` | `var(--sn-green-950)` | Tinta (texto principal) |
| `--ink-2` | `#06382a` | Tinta secundária |
| `--glow` | `16 185 129` | Valor RGB para efeitos de glow/blur |

### Cores de interface

| Variável | Valor |
|----------|-------|
| `--color-primary` | `var(--sn-green-700)` |
| `--color-primary-hover` | `var(--sn-green-800)` |
| `--color-primary-active` | `var(--sn-green-900)` |
| `--color-accent` | `var(--sn-green-500)` |
| `--color-bg` | `var(--sn-white)` |
| `--color-bg-alt` | `var(--sn-gray-50)` |
| `--color-bg-dark` | `var(--ink)` |
| `--color-surface` | `var(--sn-white)` |
| `--color-border` | `var(--sn-gray-200)` |
| `--color-text` | `var(--sn-gray-900)` |
| `--color-text-muted` | `var(--sn-gray-500)` |
| `--color-text-inverse` | `var(--sn-white)` |
| `--color-link` | `var(--sn-green-700)` |
| `--color-focus-ring` | `var(--sn-green-400)` |

## Tipografia

### Fontes

| Fonte | Uso | Pesos |
|-------|-----|-------|
| **Inter** | Texto corporal, interface | 400, 500, 600, 700, 800 |
| **Space Grotesk** | Títulos, exibição | 500, 600, 700 |
| **JetBrains Mono** | Monoespaçado, rótulos técnicos | 400, 500 |

Todas importadas do Google Fonts em `src/index.css`.

### Variáveis de fonte

| Variável | Valor |
|----------|-------|
| `--font-sans` | `"Inter", "Segoe UI", system-ui, -apple-system, sans-serif` |
| `--font-display` | `"Space Grotesk", "Inter", system-ui, sans-serif` |
| `--font-mono` | `"JetBrains Mono", ui-monospace, SFMono-Regular, monospace` |

### Tamanhos de fonte

| Variável | Valor |
|----------|-------|
| `--fs-xs` | `0.75rem` |
| `--fs-sm` | `0.875rem` |
| `--fs-base` | `1rem` |
| `--fs-lg` | `1.125rem` |
| `--fs-xl` | `1.25rem` |
| `--fs-2xl` | `1.5rem` |
| `--fs-3xl` | `2rem` |
| `--fs-4xl` | `2.75rem` |

### Pesos de fonte

| Variável | Valor |
|----------|-------|
| `--fw-regular` | `400` |
| `--fw-medium` | `500` |
| `--fw-semibold` | `600` |
| `--fw-bold` | `700` |

### Altura de linha

| Variável | Valor |
|----------|-------|
| `--lh-tight` | `1.12` (títulos) |
| `--lh-base` | `1.65` (texto corporal) |

## Espaçamento

| Variável | Valor |
|----------|-------|
| `--space-1` | `4px` |
| `--space-2` | `8px` |
| `--space-3` | `12px` |
| `--space-4` | `16px` |
| `--space-5` | `24px` |
| `--space-6` | `32px` |
| `--space-7` | `48px` |
| `--space-8` | `64px` |
| `--space-9` | `96px` |

## Raio (border-radius)

| Variável | Valor |
|----------|-------|
| `--radius-sm` | `8px` |
| `--radius-md` | `14px` |
| `--radius-lg` | `22px` |
| `--radius-xl` | `28px` |
| `--radius-pill` | `999px` |

## Sombras

| Variável | Valor |
|----------|-------|
| `--shadow-sm` | `0 1px 2px rgba(4, 38, 26, 0.06)` |
| `--shadow-md` | `0 10px 28px -12px rgba(4, 38, 26, 0.16)` |
| `--shadow-lg` | `0 24px 56px -20px rgba(4, 38, 26, 0.28)` |
| `--shadow-glow` | `0 12px 32px -12px rgb(var(--glow) / 0.55)` |

## Layout

| Variável | Valor | Descrição |
|----------|-------|-----------|
| `--header-h` | `76px` | Altura do header (usado em `scroll-margin-top`) |
| `--z-header` | `70` | Z-index do header |
| `--z-float` | `60` | Z-index de elementos flutuantes (WhatsApp) |
| `--z-preloader` | `90` | Z-index do preloader |
| `--z-cursor` | `95` | Z-index do cursor personalizado |
| `--ease` | `cubic-bezier(0.16, 1, 0.3, 1)` | Curva de easing padrão |

## Classes utilitárias globais (definidas em `index.css`)

| Classe | Descrição |
|--------|-----------|
| `.skip-link` | Link "Pular para o conteúdo" (acessibilidade) |
| `.container-section` | Container centralizado (`max-width: 1180px`) |
| `.eyebrow` | Label pequeno acima dos títulos de seção |
| `.section-head` | Bloco de cabeçalho de seção |
| `.btn` | Botão base (inclui `.btn-primary`, `.btn-ghost`) |
| `.card` | Card base com borda, sombra e hover |
| `.glass` | Superfície com vidro fosco (backdrop-filter) |
| `[data-reveal]` | Elemento com animação de entrada ao scroll |
| `.sr-only` | Texto apenas para leitores de tela |

## Breakpoints (media queries)

| Breakpoint | Condição | Uso |
|------------|----------|-----|
| Mobile | `@media (max-width: 560px)` | Telas pequenas |
| Mobile/tablet | `@media (max-width: 620px)` | |
| Tablet | `@media (max-width: 860px)` | |
| Tablet/desktop | `@media (max-width: 900px)` | Rodapé |
| Desktop | `@media (max-width: 920px)` | Menu mobile, FAQ |
| Desktop | `@media (max-width: 980px)` | Grid de serviços (2 colunas) |
| Desktop | `@media (max-width: 1020px)` | Hero responsivo |
| Desktop | `@media (max-width: 48rem)` (CookieConsent) | Banner de cookies |

## Preferências do usuário

- `prefers-reduced-motion: reduce` — anula todas as animações e transições
- `pointer: fine` — ativa o cursor personalizado apenas em dispositivos com mouse
