const UserController = require('../controllers/user_controller')
const AuthController = require('../controllers/auth/auth_controller')
const AuthRolesCheck = require('../controllers/auth/auth_roles_check')

function Routes(app) {
  app.post("/user/register", async (req, res) => { await UserController.create(req, res) })
  app.put("/user/authenticate", async (req, res) => { await UserController.authenticate(req, res) })

  app.get("/auth/:id", AuthRolesCheck.checkUserRole, (req, res) => { AuthController.index(req, res) })
}

module.exports = Routes