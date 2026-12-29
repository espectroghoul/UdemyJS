const express = require('express');
const app = express();
//         criar, ler  atualizar apagar
//CRUD -> CREATE, READ, UPDATE,  DELETE
//         POST   GET     PUT    DELETE

// o /home é chamado de rota todo o caminho de barra e nome da pasta que vem depois do
// endereço da pagina é chamado de rota, então /home/principal já seria outra rota 
// https://meusite.com/home <- GET -> Busca e entrega a pagina

// req(requisição) é o o pedido de busca do get
// res(resposta) parece ser um tipo de return ou resolve
app.get('/', (req, res) => {
    res.send(`
        <form action="/" method="POST">
        Nome do cliente: <input type="text" name="nome">
        <button>Olá mundo!</button>
        </form>
        `);
});

app.post('/', (req, res) => {
    res.send('Recebi o formulario')
});

app.get('/contato', (req, res) => {
    res.send('Obrigado por entrar em contato com a gente.');
})

//não rode sua aplicação em portas padrão por que ela pode estar em uso e apresentar erro
//não use o code run para executar
app.listen(3000, () => {
    console.log('Acessar http://localhost:3000');
    console.log('Servidor executando na porta 3000');
});

