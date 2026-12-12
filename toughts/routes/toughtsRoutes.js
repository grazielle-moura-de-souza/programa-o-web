const express = require('express')
const router = express.Router() // <-- O erro geralmente está aqui!

const ToughtController = require('../controllers/ToughtController')

router.get('/', ToughtController.showToughts)

module.exports = router
