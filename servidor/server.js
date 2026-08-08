/* CADASTRO DE USUÁRIOS
- CRIAR USUÁRIO
    - receber (email, nome, telefone)
- DELETAR USUÁRIO
- VER OS USUÁRIOS
*/

const express = require("express");
const app = express();
app.use(express.json())

let usuarios = []
let id = 1

app.post('/usuarios', (req, res) => {

    const { name, email, telefone} = req.body;

    const user = {
        id: id++,
        name: name, 
        email: email,
        telefone: telefone,
        criadoEm: new Date(),
    }

    usuarios.push(user);

    res.status(200).send(user)
})

app.get('/usuarios', (req, res) => {
    res.status(200).send(usuarios);
})

app.get("/buscar/usuario/:id", (req, res)=> {
    const id = req.params.id;
    const indexUsuario = usuarios.find( usuario => usuario.id == id)
    res.status(200).send(indexUsuario)
})


app.listen(3333, () => {
    console.log("Servidor rodando")
})