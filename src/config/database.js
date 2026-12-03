const path = require("node:path");
const { Sequelize } = require("sequelize");

// O arquivo SQLite ficará dentro da pasta database, ou seja, na raiz do projeto.

const caminhoBanco = path.join(__dirname, "../../database/perfil.sqlite");

const sequelize = new Sequelize ({
    dialect: "sqlite",
    storage: caminhoBanco,
    logging: false
});

module.exports = sequelize;