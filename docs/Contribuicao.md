# Contribuição

Obrigado por considerar contribuir com o projeto Stratum Net! Abaixo estão as diretrizes para desenvolvimento.

## Como começar

1. Faça um fork do repositório
2. Crie uma branch a partir de `main`:
   ```bash
   git checkout -b feature/minha-feature
   ```
3. Instale as dependências:
   ```bash
   cd stratum-net-front
   npm install
   ```
4. Crie o arquivo `.env` baseado em `docs/VariaveisAmbiente.md`
5. Rode em modo desenvolvimento:
   ```bash
   npm run dev
   ```

## Padrões de código

- **Linguagem:** JavaScript (ESM/ES modules)
- **Estilização:** CSS puro com variáveis CSS definidas em `src/index.css`
- **Componentes:** função + JSX (React 19)
- **Imports:** use extensão `.js`/`.jsx` nos imports locais (conforme já usado no projeto)
- **Lint:** execute `npm run lint` antes de commitar
- **Commits:** mensagens claras em português, ex: `feat: adiciona filtro de categoria nos serviços`

## Estrutura de novas funcionalidades

### Nova seção da página
1. Crie o componente em `src/components/sections/NomeSecao/` (`NomeSecao.jsx` + `NomeSecao.css`)
2. Importe e adicione em `App.jsx` dentro de `<main>`
3. Adicione o link de navegação em `NAV_FOOTER` (App.jsx) e `NAV_ITEMS` (Navbar.jsx), se aplicável

### Novo componente de UI
1. Crie em `src/components/ui/NomeComponente/` (`NomeComponente.jsx` + `NomeComponente.css`)
2. Exporte como default e use onde necessário

### Novo dado estático
1. Adicione o arquivo JSON/JS em `src/data/`
2. Importe no componente que consumirá os dados

## Testes

Atualmente o projeto não possui suite de testes automatizados. Antes de enviar um pull request:

- Verifique se o build funciona: `npm run build`
- Verifique se não há erros de lint: `npm run lint`
- Teste manualmente em desktop e mobile
- Verifique acessibilidade (navegação por teclado, foco visível, leitor de tela)

## Pull Requests

1. Certifique-se de que a branch esteja atualizada com `main`
2. Descreva claramente o que foi alterado e por quê
3. Anexe screenshots se houver mudanças visuais
4. Aguarde revisão antes de mesclar

## Suporte

Para dúvidas sobre o projeto, entre em contato pelos canais informados na seção Contato do site ou abra uma issue no repositório.
