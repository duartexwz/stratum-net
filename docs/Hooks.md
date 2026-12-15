# Custom Hooks

## useReveal (`src/hooks/useReveal.js`)

Observa elementos com o atributo `data-reveal` e adiciona a classe `.in` quando entram na viewport, disparando a animação de entrada CSS.

```js
import useReveal from "./hooks/useReveal.js";

function MeuComponente() {
  useReveal(); // observa todos os [data-reveal] no documento
  return <div data-reveal>Conteúdo que aparece ao rolar</div>;
}
```

### Parâmetros
- `deps` (array, opcional, padrão `[]`): dependências do `useEffect`. Quando alteradas, o observador é reconectado.

### Comportamento
- Usa `IntersectionObserver` com `threshold: 0.15` e `rootMargin: "0px 0px -40px 0px"`
- A classe `.in` é definida em `src/index.css` (opacidade 1, transform none, transição de 0.8s)
- Respeita `prefers-reduced-motion` (anula animações)

### Uso no projeto
Chamado uma única vez em `App.jsx` para observar todos os elementos `[data-reveal]` do site.

---

## useAnalytics (`src/hooks/useAnalytics.js`)

Dispara um `pageview` do Google Analytics 4 ao montar o componente. Usa `window.location` diretamente porque o site usa navegação por âncoras (`#`) e não rotas tradicionais.

```js
import { useAnalytics } from "./hooks/useAnalytics.js";

function MinhaPagina() {
  useAnalytics(); // envia pageview para GA4 ao montar
  return <div>...</div>;
}
```

### Comportamento
- Chama `pageview(pathname + search + hash)` da `src/lib/analytics.js`
- Só funciona no cliente (`typeof window !== "undefined"`)
- Respeita o consentimento de cookies (ver `analytics.js`)

### Uso no projeto
Usado em `Home.jsx` e `PoliticaPrivacidade.jsx`.

---

## useFeedbacks (`src/hooks/useSupabaseServices.js`)

Gerencia o estado de feedbacks (depoimentos de clientes) via Supabase.

```js
import { useFeedbacks } from "./hooks/useSupabaseServices.js";

function Feedbacks() {
  const { feedback, carregando, erro, adicionarFeedback, recarregar } = useFeedbacks();
  // ...
}
```

### Retorno

| Propriedade | Tipo | Descrição |
|-------------|------|-----------|
| `feedback` | `Array` | Lista de depoimentos carregados |
| `carregando` | `boolean` | Se está carregando dados |
| `erro` | `string \| null` | Mensagem de erro, se houver |
| `adicionarFeedback` | `Function` | Adiciona um novo depoimento (chama Supabase) |
| `recarregar` | `Function` | Recarrega a lista de feedbacks |

### Funções internas
- `carregarFeedbacks()`: chama `supabaseServices.buscarDados()`
- `adicionarFeedback(dadosFeedback)`: chama `supabaseServices.criarFeedback({ cliente, cargo, empresa, comentario, avaliacao })`

### Uso no projeto
Usado no componente `Feedback.jsx` para carregar e exibir depoimentos de clientes.
