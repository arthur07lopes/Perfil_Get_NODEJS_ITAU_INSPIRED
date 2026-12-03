const app = require("./src/app");
const sequelize = require("./src/config/database");
const perfil = require("./src/models/perfil");

const PORTA = process.env.PORT || 3000;

async function iniciarServidor() {
    try {
        // confirma que o Node consegue conversar com o arquivo SQLite.

        await sequelize.authenticate();
        console.log("Conexão com o SQLite realizada com sucesso :D.");

        // cria a tabela caso ela ainda não existe.

        await sequelize.sync();

        // cria um registro demonstrativo somente na primeira execução.

        await perfil.findOrCreate({
            where: { id: 1 },
            defaults: {
                nome: "Arthur Santos Lopes",
                profissao: "Aluno de Programação Full-Stack",
                cidade: "Santa Cruz Do Sul - RS",
                online: true
            }
        });

        // inicia o servidor depois que o banco estiver pronto.
        app.listen(PORTA, () => {
            console.log(`Servidor disponível no diretório: http://localhost:${PORTA}/perfil`);
        });
    } catch (erro) {
        console.error("Não foi possível iniciar a aplicação :/  :", erro);
        process.exitCode = 1;
    }
}

iniciarServidor()