const User = require('../models/user')


class UserController {
    static async create(req, res) {
        const { login, password, age } = req.body

        let user = await User.create({ login, password, age})
        await user.save()

        res.json({sucess: true})
    }

    static async authenticate(req, res) {
        const {login, password } = req.body

        let user = await User.findiOne({
            where: {login, password}
        })

        if (user) {
            res.json({sucess: true, userID: user.id})
        } else {
            res.json({sucess: false})
        }
        }
    }

    module.exports = UserController
