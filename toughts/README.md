# Toughts (em andamento)

Projeto de pensamentos compartilhados feito com Node.js, Express, Handlebars e **Sequelize** (MySQL). Está em desenvolvimento: já tem a estrutura MVC, a conexão com o banco, os modelos `User` e `Tought`, sessões com arquivo e a página inicial.

## Tecnologias
Node.js · Express 5 · Handlebars · Sequelize · MySQL (`mysql2`) · express-session · bcryptjs · express-flash

## Como rodar
1. Crie um banco MySQL chamado `toughts` (usuário `root`, sem senha, como no XAMPP local)
2. ```bash
   cd toughts
   npm install
   node index.js
   ```
3. Abra `http://localhost:3000`
