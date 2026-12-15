# Deploy

## Build de produção

```bash
cd stratum-net-front
npm install
npm run build
```

O resultado será gerado na pasta `dist/` (estático, pronto para servir por qualquer servidor HTTP ou CDN).

### Scripts relacionados

| Script | Comando |
|--------|---------|
| `build` | `vite build` — gera o bundle otimizado em `dist/` |
| `preview` | `vite preview` — serve o build localmente para teste |
| `lint` | `eslint .` — analisa qualidade do código |

---

## Docker (produção/homologação)

O repositório inclui `Dockerfile` e `docker-compose.yml`.

### Dockerfile (`stratum-net-front/Dockerfile`)

- Imagem base: `node:22-alpine`
- Porta exposta: `5173`
- Comando: `npm run dev -- --host 0.0.0.0 --port 5173 --strictPort`

### docker-compose.yml (raiz)

```yaml
services:
  frontend:
    container_name: stratum-net-front
    build:
      context: ./stratum-net-front
      dockerfile: Dockerfile
    ports:
      - "8003:5173"
    env_file:
      - ./stratum-net-front/.env
    volumes:
      - ./stratum-net-front/src:/app/src
    restart: unless-stopped
```

### Comandos

```bash
# Build e subir em background
docker compose up -d --build

# Ver logs em tempo real
docker compose logs -f

# Parar
docker compose stop

# Parar e remover containers, redes e volumes
docker compose down

# Rebuild forçado (sem cache)
docker compose build --no-cache
```

O volume montado (`./stratum-net-front/src:/app/src`) permite desenvolvimento com recarga automática no modo dev.

---

## Vercel (produção)

O site está configurado para deploy no Vercel (referenciado nas meta tags OG: `https://stratum-net.vercel.app/`).

### Passos

1. Conecte o repositório ao Vercel (importar GitHub/GitLab ou CLI).
2. Configure as variáveis de ambiente em **Settings > Environment Variables** (ver `VariaveisAmbiente.md`):
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_GA_MEASUREMENT_ID`
   - `VITE_GA_COOKIE_DOMAIN`
   - `VITE_EMAIL_SERVICE_ID`
   - `VITE_EMAIL_TEMPLATE_ID`
   - `VITE_EMAIL_PUBLIC_KEY`
   - `VITE_WEBHOOK_CONTATO_URL`
3. Defina o diretório root como `stratum-net-front` (se o repositório for monorepo).
4. O comando de build detectado automaticamente será `vite build`, com output em `dist`.
5. Faça o deploy. Após cada alteração nas variáveis de ambiente, faça um novo deploy.

### Build settings (Vercel)

| Configuração | Valor |
|--------------|-------|
| Framework preset | Vite |
| Build command | `npm run build` (ou `vite build`) |
| Output directory | `dist` |
| Install command | `npm install` |
| Development command | `npm run dev` |

---

## Variáveis de ambiente obrigatórias em produção

Não deixe de configurar antes do primeiro deploy:

| Variável | Necessária para |
|----------|-----------------|
| `VITE_SUPABASE_URL` | Carregar feedbacks do Supabase |
| `VITE_SUPABASE_ANON_KEY` | Autenticação anônima no Supabase |
| `VITE_EMAIL_SERVICE_ID` | Formulário de contato (EmailJS) |
| `VITE_EMAIL_TEMPLATE_ID` | Formulário de contato (EmailJS) |
| `VITE_EMAIL_PUBLIC_KEY` | Formulário de contato (EmailJS) |
| `VITE_WEBHOOK_CONTATO_URL` | Formulário de contato (EmailJS) |
| `VITE_GA_MEASUREMENT_ID` | Google Analytics 4 (opcional, mas recomendado) |
| `VITE_GA_COOKIE_DOMAIN` | Google Analytics 4 (opcional, padrão `auto`) |

Sem as variáveis do Supabase, o cliente lança erro ao iniciar. Sem as do EmailJS, o formulário de contato falha ao enviar.
