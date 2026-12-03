const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

//O modelo representa a tela "perfis" no banco SQLite.

const Perfil = sequelize.define("Perfil", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING(80),
        allowNull: false
    },
    profissao: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    cidade: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    online: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    },
}, {
    tableName: "perfis",
    timestamps: false
});

module.exports = Perfil;