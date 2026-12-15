# Variáveis de Ambiente

O arquivo `.env` deve ser criado na raiz de `stratum-net-front/` e **não é versionado** (está no `.gitignore`).

## Modelo de arquivo `.env`

```env
# --- Supabase (feedbacks de clientes) ---
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anonima_aqui

# --- Google Analytics 4 ---
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_GA_COOKIE_DOMAIN=auto

# --- EmailJS (formulário de contato) ---
VITE_EMAIL_SERVICE_ID=seu_service_id
VITE_EMAIL_TEMPLATE_ID=seu_template_id
VITE_EMAIL_PUBLIC_KEY=sua_chave_publica
VITE_WEBHOOK_CONTATO_URL=https://api.emailjs.com/api/v1.0/email/send
```

## Detalhamento por variável

| Variável | Obrigatório | Exemplo | Descrição |
|----------|-------------|---------|-----------|
| `VITE_SUPABASE_URL` | Sim | `https://abcdefg.supabase.co` | URL do projeto Supabase |
| `VITE_SUPABASE_ANON_KEY` | Sim | `eyJhbG...` | Chave anônima pública do Supabase |
| `VITE_GA_MEASUREMENT_ID` | Não | `G-ABC123DEF456` | ID de medição do Google Analytics 4. Se não informado ou inválido, o GA4 não é carregado. |
| `VITE_GA_COOKIE_DOMAIN` | Não | `auto` ou `.seusite.com.br` | Domínio do cookie do GA4. Padrão: `auto`. |
| `VITE_EMAIL_SERVICE_ID` | Sim | `service_xxxxxxx` | ID do serviço no EmailJS |
| `VITE_EMAIL_TEMPLATE_ID` | Sim | `template_xxxxxxx` | ID do template de e-mail no EmailJS |
| `VITE_EMAIL_PUBLIC_KEY` | Sim | `user_xxxxxxx` | Chave pública do EmailJS |
| `VITE_WEBHOOK_CONTATO_URL` | Sim | `https://api.emailjs.com/api/v1.0/email/send` | Endpoint de envio do EmailJS |

## Como configurar no Docker

O `docker-compose.yml` já carrega automaticamente o arquivo `./stratum-net-front/.env`:

```yaml
env_file:
  - ./stratum-net-front/.env
```

Certifique-se de que o `.env` existe antes de executar `docker compose up`.

## Como configurar no Vercel

No painel do Vercel, acesse:

**Settings > Environment Variables**

Adicione cada variável acima para os ambientes **Production**, **Preview** e **Development** conforme necessário. Após adicionar, faça um novo deploy.

## Observações importantes

1. O cliente Supabase (`src/lib/supabase.js`) lança um erro se `VITE_SUPABASE_URL` ou `VITE_SUPABASE_ANON_KEY` estiverem ausentes.
2. O Google Analytics só é carregado se o usuário consentir (via `CookieConsent`) **e** se houver um `VITE_GA_MEASUREMENT_ID` válido (começando com `G-`).
3. O formulário de contato (`FormContato`) lança erro se as variáveis do EmailJS estiverem ausentes.
4. Todas as variáveis são injetadas via Vite, portanto precisam do prefixo `VITE_` para serem acessíveis no cliente via `import.meta.env`.
