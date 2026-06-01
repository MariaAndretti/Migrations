require("dotenv").config()

const express = require('express')
const routes = require('./config/routes')

let app = express()
app.use(express.json())

routes(app)

app.listen(3000, () => { console.log("Servidor online!") })