const Perfil = require("../models/perfil");

// Busca o perfil no banco de dados do SQLite e envia os dados para a página EJS.

async function mostrarPerfil(req, res, next) {
    try {
        const perfilEncontrado = await Perfil.findByPk(1);

        if (!perfilEncontrado) {
            return res.status(404).render("erro", {
                titulo: "Perfil não encontrado",
                mensagem: "Ainda não existe um perfil cadastrado para esta demonstração."
            });
        }

        res.render("perfil", {
            titulo: "Perfil demonstrativo",
            perfil: perfilEncontrado.get({ plain: true })
        });
    } catch (erro) {
        next(erro);
    }
}

module.exports = { mostrarPerfil };