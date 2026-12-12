# CRUD com Node.js e MySQL

Aplicação web de cadastro de livros usando Node.js, Express, Handlebars e MySQL. Foi construída em etapas, e cada pasta traz uma evolução do mesmo projeto.

## Etapas
| Pasta | O que foi adicionado |
|---|---|
| [1_instalacao_mysql](./1_instalacao_mysql) | Conexão com o MySQL e formulário para **cadastrar** livros |
| [3_resgatar_dados](./3_resgatar_dados) | **Listar** todos os livros e ver o **detalhe** de cada um |
| [4_atualizacao_de_dados](./4_atualizacao_de_dados) | **Editar** e **excluir** livros (CRUD completo) |

A versão completa é a `4_atualizacao_de_dados`.

## Tecnologias
Node.js · Express 5 · express-handlebars · MySQL (pacote `mysql`) · nodemon

## Como rodar
Pré-requisitos: [Node.js](https://nodejs.org) e um MySQL ativo (ex.: XAMPP).

1. Crie o banco e a tabela rodando o arquivo [`schema.sql`](./schema.sql) (banco `aulanode`, tabela `books`)
2. Entre na pasta da etapa e instale os pacotes:
   ```bash
   cd node-mysql-crud/4_atualizacao_de_dados
   npm install
   node index.js
   ```
3. Abra `http://localhost:3000`

A conexão usa `root` sem senha em `localhost`, que é o padrão do XAMPP local (veja o final do `index.js`).

## Pontos de melhoria
- As consultas das etapas 1 e 3 montam o SQL com texto direto; o ideal é usar valores seguros (`?`), como já foi feito na atualização da etapa 4.
- Usar um arquivo `.env` para os dados de conexão.
