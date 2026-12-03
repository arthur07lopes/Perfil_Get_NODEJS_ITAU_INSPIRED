const express = require('express');
const path = require('node:path');
const perfilRoutes = require('./routes/perfilRoutes');

const app = express();

//Informa ao Express onde ficam as pastas EJS.

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

//Disponibiliza arquivos estáticos, como o CSS.

app.use(express.static(path.join(__dirname, '..', 'public')));

//Registra as rotas da aplicação.

app.use(perfilRoutes);

// Resposta simples para qualquer endereço que não exista.

app.use((req, res) => {
    res.status(404).render("erro", {
        titulo: "Página não encontrada :(",
        mensagem: "Confira o endereço e tente novamente."
    });
});

// O Express identifica este bloco como tratamento de erros por ter quatro parâmetros;

app.use((erro, req, res, next) => {
    console.error("Erro na aplicação :(  :", erro);

    res.status(500).render('erro', {
        titulo: "Não foi possível carregar a página :/",
        mensagem: "Ocorreu um problema interno. Verifique o terminal e tente novamente."
    });
});

module.exports = app;