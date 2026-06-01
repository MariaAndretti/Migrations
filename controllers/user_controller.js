const User = require('../models/user')

class UserController{
  static async create(req, res) {
    const { login, password, age, user_role } = req.body
    
    let user = await User.create({ login, password, age, user_role })
    await user.save()

    res.json({success: true, user:user})
  }

  static async authenticate(req, res) {
    const { login, password } = req.body

    let user = await User.findOne({
      where: {login, password}
    })

    if (user) {
      res.json({success: true, user: user})
    } else {
      res.json({success: false})
    }
  }
}

module.exports = UserController