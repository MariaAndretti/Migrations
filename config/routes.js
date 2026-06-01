const UserController = require('../controllers/user_controller')

function Routes (app) {
    app.post("/user/register", async (req, res) => { await UserController.create(req, res)})
    app.put("/user/authenticate", async (req, res) => { await UserController.authenticate(req, res)})
}  

module.exports = Routes