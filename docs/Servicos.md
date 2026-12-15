# Serviços Externos

## Supabase (BaaS — Backend as a Service)

Usado para armazenar e recuperar **feedbacks de clientes** (depoimentos).

### Cliente
Arquivo: `src/lib/supabase.js`

```js
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
```

### Camada de serviço
Arquivo: `src/services/supabaseServices.js`

| Método | Parâmetros | Retorno | Descrição |
|--------|------------|---------|-----------|
| `buscarDados()` | — | `Promise<Array>` | `SELECT *` na tabela `feedbacks` |
| `criarFeedback({ cliente, cargo, empresa, comentario, avaliacao })` | Objeto com dados do depoimento | `Promise<Object>` | `INSERT` na tabela `feedbacks` e retorna o registro criado |

### Tabela esperada no Supabase

```sql
create table feedbacks (
  id uuid default gen_random_uuid() primary key,
  cliente text,
  cargo text,
  empresa text,
  comentario text,
  avaliacao integer check (avaliacao >= 1 and avaliacao <= 5),
  estrelas integer,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

### Hook
Arquivo: `src/hooks/useSupabaseServices.js` → exporta `useFeedbacks()`

---

## EmailJS (envio de formulário de contato)

Usado para enviar os dados do formulário de orçamento por e-mail.

### Configuração
Variáveis necessárias (ver `VariaveisAmbiente.md`):
- `VITE_EMAIL_SERVICE_ID`
- `VITE_EMAIL_TEMPLATE_ID`
- `VITE_EMAIL_PUBLIC_KEY`
- `VITE_WEBHOOK_CONTATO_URL`

### Fluxo de envio
Arquivo: `src/components/ui/FormContato/FormContato.jsx`

1. Valida o formulário cliente-side
2. Monta o payload com `nome`, `telefone`, `telefone_limpo`, `email`, `servico`, `mensagem`
3. Faz `POST` para `VITE_WEBHOOK_CONTATO_URL` com body no formato EmailJS:
   ```json
   {
     "service_id": "...",
     "template_id": "...",
     "user_id": "...",
     "template_params": { ...dados do formulário }
   }
   ```
4. Exibe mensagem de sucesso ou erro ao usuário

---

## Google Analytics 4 (GA4)

Usado para estatísticas de navegação, sempre com **consentimento prévio do usuário** (LGPD).

### Biblioteca
Arquivo: `src/lib/analytics.js`

### Funções exportadas

| Função | Parâmetros | Descrição |
|--------|------------|-----------|
| `pageview(path)` | `string` (caminho da página) | Envia um pageview para o GA4 |
| `event({ action, category, label, value })` | Objeto | Envia um evento personalizado |

### Controle de consentimento
- O `gtag.js` só é carregado dinamicamente se:
  1. O usuário deu consentimento para cookies analíticos (`localStorage` chave `stratum_net_cookie_consent`)
  2. Existe um `VITE_GA_MEASUREMENT_ID` válido (começando com `G-`)
- Sem consentimento ou sem ID, nada é carregado e nenhum cookie é definido

### Hook
Arquivo: `src/hooks/useAnalytics.js` → exporta `useAnalytics()`, dispara `pageview` ao montar páginas

### Configuração no Vercel
Adicionar `VITE_GA_MEASUREMENT_ID` e `VITE_GA_COOKIE_DOMAIN` nas Environment Variables do projeto.
