const express = require('express');
const app = express();

app.get('/', (req, res) => {
    res.send(`
        <form action="/" method="POST">
        Nome do cliente: <input type="text" name="nome">
        <button>Olá mundo!</button>
        </form>
        `);
});
//as chaves nos params é para torna-los opcional
app.get('/testes{/:idUsuarios}{/:parametro}', (req, res) => {
    console.log(req.params)
    res.send(req.params.idUsuarios ?? 'Sem ID');
})

//                            url params          queryStrings
// http://facebook.com/profiles/12345?campanha=googleads&nome_campanha=seila
app.post('/', (req, res) => {
    res.send('Recebi o formulario')
});

app.listen(3000, () => {
    console.log('Acessar http://localhost:3000');
    console.log('Servidor executando na porta 3000');
});

