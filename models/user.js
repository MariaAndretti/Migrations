'use strict';

const database = require("../config/database")
const {DataTypes} = require("sequelize")

const {Model} = require('sequelize');

class User extends Model {
  static associate(models) {}
}

User.init({
  login: DataTypes.STRING,
  password: DataTypes.STRING,
  age: DataTypes.INTEGER,
  user_role: DataTypes.STRING
}, {
  sequelize: database,
  modelName: 'User',
});

module.exports = User

// companyId: {
//   type: Sequelize.INTEGER,
//   allowNull: false, // Define se o funcionário DEVE obrigatoriamente ter uma empresa
//   references: {
//     model: 'Companies', // Nome da tabela alvo (no plural, como está no banco)
//     key: 'id'           // Coluna alvo na tabela de Empresas
//   },
//   onUpdate: 'CASCADE',  // Se o ID da empresa mudar, atualiza aqui também
//   onDelete: 'CASCADE'   // Se a empresa for deletada, deleta todos os funcionários dela
// },