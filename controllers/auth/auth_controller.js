class AuthController{
  static async index(req, res) {
    res.status(200).json({
      success: true,
      userLogin: req.session.user.login,
      message:"Página destinada apenas a administrador"
    })
  }
}

module.exports = AuthController