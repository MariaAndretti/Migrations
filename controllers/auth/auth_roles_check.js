const User = require("../../models/user")

class AuthRolesCheck {
  static async checkUserRole(req, res, next) {
    const { id } = req.params
    
    let user = await User.findByPk(id)

    if (!user) {
      res.status(404).json({success: false})
    } else {
      if(user.user_role == 'admin') {
      req.session = {user: user}
      next()

      } else {
        res.status(401).json({sucess: false, message: "Unauthorized"})
      }
    }
  }
}

module.exports = AuthRolesCheck