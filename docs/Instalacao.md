# Instalação

## Pré-requisitos

- **Node.js** 22+ (recomendado) ou **Docker** + **Docker Compose**
- **npm** (vem com o Node.js)

## Opção 1: Desenvolvimento local (sem Docker)

### 1. Acesse a pasta do frontend

```bash
cd stratum-net-front
```

### 2. Instale as dependências

```bash
npm install
```

### 3. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz de `stratum-net-front/` baseado no exemplo abaixo (veja [VariaveisAmbiente.md](VariaveisAmbiente.md)):

```bash
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua_chave_anon
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_GA_COOKIE_DOMAIN=auto
VITE_EMAIL_SERVICE_ID=seu_service_id
VITE_EMAIL_TEMPLATE_ID=seu_template_id
VITE_EMAIL_PUBLIC_KEY=sua_public_key
VITE_WEBHOOK_CONTATO_URL=https://api.emailjs.com/api/v1.0/email/send
```

### 4. Rode em modo desenvolvimento

```bash
npm run dev
```

O servidor estará disponível em `http://localhost:5173`.

### 5. Outros scripts disponíveis

| Script | Comando | Finalidade |
|--------|---------|------------|
| `dev` | `vite` | Servidor de desenvolvimento com HMR |
| `build` | `vite build` | Build de produção para `dist/` |
| `lint` | `eslint .` | Executa linter no código |
| `preview` | `vite preview` | Pré-visualiza o build de produção localmente |

## Opção 2: Com Docker (recomendado para produção/homologação)

### 1. Na raiz do repositório

Certifique-se de que o arquivo `.env` existe em `stratum-net-front/`.

### 2. Suba o container

```bash
docker compose up -d --build
```

O frontend estará disponível em `http://localhost:8003` (mapeado para a porta 5173 do container).

### 3. Comandos úteis do Docker

```bash
# Ver logs
docker compose logs -f

# Parar o container
docker compose stop

# Parar e remover containers
docker compose down

# Rebuild forçado
docker compose up -d --build
```

O `docker-compose.yml` monta o volume `./stratum-net-front/src:/app/src`, permitindo recarga automática no modo dev.

## Opção 3: Build estático para deploy

```bash
cd stratum-net-front
npm install
npm run build
```

O resultado será gerado na pasta `dist/` e pode ser servido por qualquer servidor estático (Nginx, Vercel, Netlify, etc.).

## Variáveis de ambiente obrigatórias

| Variável | Obrigatório | Descrição |
|----------|-------------|-----------|
| `VITE_SUPABASE_URL` | Sim | URL do projeto Supabase |
| `VITE_SUPABASE_ANON_KEY` | Sim | Chave anônima do Supabase |
| `VITE_GA_MEASUREMENT_ID` | Não | ID de medição GA4 (sem ele, analytics não carrega) |
| `VITE_GA_COOKIE_DOMAIN` | Não | Domínio do cookie GA4 (padrão: `auto`) |
| `VITE_EMAIL_SERVICE_ID` | Sim (formulário) | Service ID do EmailJS |
| `VITE_EMAIL_TEMPLATE_ID` | Sim (formulário) | Template ID do EmailJS |
| `VITE_EMAIL_PUBLIC_KEY` | Sim (formulário) | Public key do EmailJS |
| `VITE_WEBHOOK_CONTATO_URL` | Sim (formulário) | URL do webhook de envio de e-mail |
