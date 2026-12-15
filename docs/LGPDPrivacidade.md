# LGPD e Privacidade

O site da Stratum Net está em conformidade com a **Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)**.

## Política de Privacidade

A página completa fica em `src/pages/PoliticasPrivacidade/PoliticaPrivacidade.jsx` e abrange 9 seções:

1. Quem somos
2. Dados que coletamos
3. Como usamos seus dados
4. Compartilhamento de dados
5. Cookies e Google Analytics
6. Seus direitos (LGPD)
7. Retenção de dados
8. Segurança
9. Contato e Encarregado de Dados

## Dados coletados

| Categoria | Exemplos | Fonte |
|-----------|----------|-------|
| Identificação | nome, e-mail, telefone, empresa, cargo, endereço | Formulários de contato, orçamento, WhatsApp |
| Navegação | IP, navegador, páginas visitadas, tempo, dispositivo | Cookies + Google Analytics |
| Comunicação | mensagens via WhatsApp, e-mail, telefone | Canais de atendimento |

**Não são coletados:** dados sensíveis (saúde, origem étnica, crenças, biométricos) nem dados de crianças menores de 18 anos sem consentimento dos responsáveis.

## Cookies e Google Analytics

### Banner de consentimento
Componente: `src/components/ui/CookieConsent/CookieConsent.jsx`

- Exibe banner no primeiro acesso
- Opções: **Aceitar** ou **Recusar** cookies analíticos
- Escolha salva em `localStorage` (chave: `stratum_net_cookie_consent`)
- Após a escolha, a página é recarregada para aplicar a preferência

### Google Analytics 4 (GA4)
- Biblioteca: `gtag.js`, carregado dinamicamente apenas após consentimento
- Arquivo: `src/lib/analytics.js`
- Condições para carregar:
  1. Usuário consentiu com cookies analíticos
  2. `VITE_GA_MEASUREMENT_ID` válido (começando com `G-`)
- IPs anonimizados
- Dados usados apenas para melhorar o site (estatísticas anonimizadas)
- Sem identificação pessoal dos visitantes

### Cookies essenciais
Necessários para o funcionamento do site (sessão, segurança). Não podem ser desativados e não requerem consentimento.

## Direitos do titular (LGPD)

Conforme a seção 6 da política, o usuário pode, a qualquer momento e gratuitamente:

- Confirmar a existência de tratamento de seus dados
- Acessar seus dados pessoais
- Corrigir dados incompletos, inexatos ou desatualizados
- Solicitar anonimização, bloqueio ou eliminação de dados desnecessários/excessivos
- Solicitar portabilidade de seus dados a outro fornecedor
- Revogar o consentimento
- Obter informações sobre entidades com as quais seus dados foram compartilhados

**SLA de resposta:** até 15 dias.

### Contato para exercício de direitos

- E-mail: `privacidade@stratumnet.com.br`
- Telefone/WhatsApp: `(11) 9000-0000`
- Endereço: StratumNet - Infraestrutura de Redes e IoT, São Paulo, SP

## Compartilhamento de dados

Dados podem ser compartilhados com:

- **Prestadores de serviço:** hospedagem, envio de e-mails, ferramentas de atendimento (Supabase), analítica (Google Analytics) — estritamente para operar o site e serviços
- **Autoridades:** quando exigido por lei, ordem judicial ou órgão regulador

Todo compartilhamento é feito com contratos que garantem confidencialidade e segurança, em conformidade com a LGPD.

## Segurança

- Criptografia em trânsito (HTTPS)
- Controle de acesso
- Monitoramento de infraestrutura de rede
- Dados mantidos apenas pelo período necessário (obrigações legais, fiscais, contratuais)
- Após esse período, dados são eliminados ou anonimizados

## Encarregado de Dados (DPO)

Responsável por receber solicitações de direitos e dúvidas sobre a política. Contato na seção 9 da Política de Privacidade.
