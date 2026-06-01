'use strict';

const database = require("../config/database")
const {DataTypes} = require("sequelize")

const { Model } = require('sequelize');


  class User extends Model {

    static associate(models) {

    }
  }
   User.init({
    login: DataTypes.STRING,
    pasaword: DataTypes.STRING,
    age: DataTypes.INTEGER

  }, {
    sequelize: database,
    modelName: 'User',
  });

module.exports = User