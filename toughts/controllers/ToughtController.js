const Tough = require('../models/Tought')
const User = require('../models/User')

module.exports = class ToughtContoller {
    static async showToughts(req, res) {
        res.render('toughts/home')
    }
}