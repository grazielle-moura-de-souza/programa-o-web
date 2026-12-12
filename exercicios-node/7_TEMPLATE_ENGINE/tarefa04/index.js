const express = require('express');
const { engine } = require('express-handlebars');

const app = express();

app.use(express.static('public'));

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');

const produtos = [
    { id: 1, nome: 'Notebook', preco: 3500 },
    { id: 2, nome: 'Celular', preco: 2200 },
    { id: 3, nome: 'Fone', preco: 180 }
];

app.get('/', (req, res) => {
    res.render('home', { produtos });
});

app.get('/produto/:id', (req, res) => {
    const produto = produtos.find(p => p.id == req.params.id);

    if (!produto) {
        return res.status(404).send('Produto não encontrado');
    }

    res.render('produto', { produto });
});

app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000');
});