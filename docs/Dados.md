# Dados Estáticos

Todos os arquivos de dados ficam em `src/data/` e são importados diretamente nos componentes.

## stratumNet.json

Contém dados globais do site: contatos, lista simples de serviços e configuração do formulário.

```json
{
  "contatos": [
    { "tipo": "WhatsApp", "valor": "(61) 98417-1546", "numeroLimpo": "5561984171546" },
    { "tipo": "WhatsApp", "valor": "(61) 98409-2729", "numeroLimpo": "5561984092729" },
    { "tipo": "E-mail", "valor": "stratumnet.suporte@gmail.com" },
    { "tipo": "Horário de atendimento", "valor": "Segunda a sexta, das 8h às 18h" }
  ],
  "servicos": [
    "Infraestrutura de Redes",
    "Suporte Técnico",
    "Consultoria / Projeto",
    "Cabeamento Estruturado",
    "CFTV e Automação",
    "Monitoramento e Segurança"
  ],
  "formulario": {
    "titulo": "Solicite seu orçamento",
    "subtitulo": "Campos com * são obrigatórios.",
    "textoBotao": "Enviar solicitação",
    "textoEnviando": "Enviando...",
    "avisoLgpd": "Seus dados são usados apenas para contato (LGPD).",
    "msgSucesso": "Solicitação enviada! Entraremos em contato em breve.",
    "msgErro": "Ocorreu um erro ao enviar. Tente novamente ou chame no WhatsApp."
  }
}
```

### Uso
- `contatos`: exibidos no rodapé (`App.jsx`) e na seção Contato
- `servicos`: usado no rodapé, no `<select>` do formulário e como fallback simples
- `formulario`: usados no `FormContato` (títulos, botões, mensagens, aviso LGPD)

---

## servicos.json

Lista detalhada de 6 serviços com metadados completos.

Exemplo de um item:

```json
{
  "id": 1,
  "titulo": "Suporte técnico",
  "categoria": "Suporte",
  "ativo": true,
  "icone": "headset",
  "descricao": "Atendimento remoto e presencial para resolver falhas de conexão, lentidão e quedas com rapidez.",
  "link": {
    "texto": "Saiba mais",
    "rota": "/servicos/suporte-tecnico"
  }
}
```

### Campos
| Campo | Tipo | Descrição |
|-------|------|-----------|
| `id` | number | Identificador único |
| `titulo` | string | Nome do serviço |
| `categoria` | string | Categoria (Suporte, Infraestrutura, Redes, IoT e Automação, Segurança) |
| `ativo` | boolean | Se o serviço é exibido no catálogo |
| `icone` | string | Chave do ícone FontAwesome (mapeada em `Servicos.jsx`) |
| `descricao` | string | Descrição do serviço |
| `link` | object | Texto e rota do link "Saiba mais" |

### Categorias disponíveis
Todos, Suporte, Infraestrutura, Redes, IoT e Automação, Segurança

### Uso
Exibido na seção `#servicos` com filtro por categoria.

---

## Faq.json

Lista de 6 perguntas frequentes.

Exemplo:

```json
{
  "id": 1,
  "pergunta": "Quanto tempo leva uma instalação de rede?",
  "resposta": "Residências e pequenos escritórios costumam ser concluídos em 1 dia. Projetos corporativos têm cronograma definido na proposta, com marcos de entrega."
}
```

### Uso
Exibido na seção `#faq` em formato de acordeão (`<details>`).

---

## etapas.js

Array de 5 etapas do processo de trabalho da empresa.

```js
const ETAPAS = [
  { titulo: "Diagnóstico", descricao: "...", prazo: "Dia 1" },
  { titulo: "Proposta", descricao: "...", prazo: "Até 48h" },
  { titulo: "Execução", descricao: "...", prazo: "Conforme projeto" },
  { titulo: "Testes e entrega", descricao: "...", prazo: "Ao final da obra" },
  { titulo: "Suporte contínuo", descricao: "...", prazo: "Contínuo" },
];
export default ETAPAS;
```

### Uso
Usado em `ComoTrabalhamos.jsx` (hub e rail) e `ComoTrabalhamosCard.jsx` (cards do rail).

---

## compromissos.json

Lista de 3 compromissos da empresa.

```json
[
  { "id": 1, "titulo": "Garantia de serviço", "descricao": "Todo serviço entregue com garantia por escrito." },
  { "id": 2, "titulo": "Documentação completa", "descricao": "Mapa da rede, senhas e configurações organizados." },
  { "id": 3, "titulo": "Atendimento com SLA", "descricao": "Prazos de resposta definidos em contrato." }
]
```

### Uso
Exibido na seção `#comoTrabalhamos` (bloco "Nosso compromisso").

---

## Mapeamento de ícones (Servicos.jsx)

| Valor no JSON | Componente FontAwesome |
|---------------|------------------------|
| `headset` | `faHeadset` |
| `roteador` | `faServer` |
| `engrenagem` | `faGear` |
| `chave` | `faWrench` |
| `iot` | `faCircleNodes` |
| `escudo` | `faShieldHalved` |
