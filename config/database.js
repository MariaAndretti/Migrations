const { Sequelize } = require("sequelize")

const URI = "postgres://postgres:senai@127.0.0.1:5433/migrations_db"

let database = new Sequelize(URI, {})

module.exports = database